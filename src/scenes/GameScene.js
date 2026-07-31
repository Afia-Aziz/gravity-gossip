import Phaser from 'phaser';
import {
  DEPTH,
  GAME_HEIGHT,
  GAME_WIDTH,
  RULES,
  THEME,
} from '../config/gameConfig.js';
import Patron from '../objects/Patron.js';
import PropItem from '../objects/PropItem.js';
import SecretNote from '../objects/SecretNote.js';
import TableZone from '../objects/TableZone.js';
import { launchTableContents } from '../systems/GravityLauncher.js';
import { assertUniqueLooks, buildRound, getGossip } from '../systems/RoundBuilder.js';
import StatChip from '../ui/StatChip.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  create() {
    this.round = this.createUniqueRound();
    this.deliveries = 0;
    this.mistakes = 0;
    this.timeLeft = RULES.roundSeconds;
    this.isRoundOver = false;
    this.inputLocked = false;

    this.drawRoom();
    this.createHud();
    this.createTablesAndPatrons();
    this.createSecrets();
    this.createProps();
    this.createHintBar();

    this.timerEvent = this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => this.tickTimer(),
    });

    this.cameras.main.fadeIn(200, 36, 23, 17);
    this.tables[2]?.pulseTutorial();
  }

  createUniqueRound() {
    let round = buildRound();
    let attempts = 0;
    while (!assertUniqueLooks(round.patrons) && attempts < 12) {
      round = buildRound();
      attempts += 1;
    }
    return round;
  }

  drawRoom() {
    const g = this.add.graphics().setDepth(DEPTH.room);
    g.fillGradientStyle(THEME.bgMid, THEME.bgMid, THEME.bgBottom, THEME.bgBottom, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    g.fillStyle(THEME.goldHex, 0.1);
    g.fillRoundedRect(56, 118, 176, 128, 14);
    g.fillRoundedRect(488, 118, 176, 128, 14);

    g.lineStyle(2, 0x000000, 0.07);
    for (let y = 300; y < GAME_HEIGHT - 40; y += 46) {
      g.lineBetween(0, y, GAME_WIDTH, y);
    }

    this.add
      .text(GAME_WIDTH / 2, 58, 'Café Drift', {
        fontFamily: THEME.fonts.display,
        fontSize: '34px',
        color: THEME.cream,
      })
      .setOrigin(0.5)
      .setDepth(DEPTH.hud);
  }

  createHud() {
    this.scoreChip = new StatChip(this, 24, 112, `Secrets 0/${RULES.winDeliveries}`, THEME.mint, 'left');
    this.timerChip = new StatChip(
      this,
      GAME_WIDTH / 2,
      112,
      `Time ${this.timeLeft}s`,
      THEME.gold,
      'center',
    );
    this.dramaChip = new StatChip(
      this,
      GAME_WIDTH - 24,
      112,
      `Drama 0/${RULES.maxMistakes}`,
      THEME.coral,
      'right',
    );

    this.feedbackText = this.add
      .text(GAME_WIDTH / 2, 168, '', {
        fontFamily: THEME.fonts.body,
        fontSize: '21px',
        fontStyle: 'bold',
        color: THEME.cream,
        backgroundColor: '#00000055',
        padding: { x: 12, y: 6 },
      })
      .setOrigin(0.5)
      .setAlpha(0)
      .setDepth(DEPTH.hud);
  }

  createHintBar() {
    this.hintText = this.add
      .text(
        GAME_WIDTH / 2,
        GAME_HEIGHT - 42,
        'TAP TABLE to flip gravity   ·   TAP GUEST to share',
        {
          fontFamily: THEME.fonts.body,
          fontSize: '16px',
          color: THEME.cream,
          backgroundColor: '#00000077',
          padding: { x: 14, y: 8 },
        },
      )
      .setOrigin(0.5)
      .setDepth(DEPTH.hud);

    this.time.delayedCall(6500, () => {
      if (this.hintText?.active) {
        this.tweens.add({ targets: this.hintText, alpha: 0.45, duration: 350 });
      }
    });
  }

  createTablesAndPatrons() {
    this.tables = [];
    this.patrons = [];

    this.round.patrons.forEach((patronData) => {
      const table = new TableZone(this, {
        id: patronData.seatId,
        x: patronData.x,
        y: patronData.y,
      }, (zone) => this.handleTableFlip(zone));

      const patron = new Patron(this, patronData, (p) => this.handleShare(p));
      this.tables[patronData.seatId] = table;
      this.patrons[patronData.seatId] = patron;
    });
  }

  createSecrets() {
    this.secrets = [];
    const slots = [0, 0, 0, 0];

    this.round.secrets.forEach((spawn) => {
      const slot = slots[spawn.tableIndex];
      slots[spawn.tableIndex] += 1;
      const seat = this.tables[spawn.tableIndex].getSeatPosition(slot);
      this.secrets.push(
        new SecretNote(this, seat.x, seat.y, spawn.gossipId, spawn.tableIndex),
      );
    });
  }

  createProps() {
    this.props = [];
    this.round.props.forEach((plan) => {
      const seat = this.tables[plan.tableIndex].getSeatPosition(plan.slot);
      this.props.push(
        new PropItem(this, seat.x, seat.y + 10, plan.key, plan.tableIndex),
      );
    });
  }

  handleTableFlip(tableZone) {
    if (this.isRoundOver || this.inputLocked) return;

    this.inputLocked = true;
    launchTableContents({
      scene: this,
      fromTable: tableZone,
      tables: this.tables,
      secrets: this.secrets,
      props: this.props,
      onEmpty: () => {
        this.inputLocked = false;
        this.showFeedback('Nothing on this table…', THEME.gold);
      },
      onComplete: () => {
        this.inputLocked = false;
      },
    });
  }

  handleShare(patron) {
    if (this.isRoundOver || this.inputLocked || patron.isSatisfied) return;

    const note = this.secrets.find(
      (s) => !s.isDelivered && !s.isFlying && s.tableIndex === patron.tableIndex,
    );

    if (!note) {
      this.showFeedback(`No secret on ${patron.patronData.name}'s table.`, THEME.gold);
      return;
    }

    if (note.gossipId === patron.wants) {
      note.markDelivered();
      patron.celebrate();
      this.deliveries += 1;
      this.scoreChip.setValue(`Secrets ${this.deliveries}/${RULES.winDeliveries}`, THEME.mint);
      this.scoreChip.pulse();
      this.showFeedback(
        `${patron.patronData.name} loved the ${getGossip(note.gossipId).label}!`,
        THEME.mint,
      );
      this.spawnBurst(patron.x, patron.y - 20, THEME.mintHex);
    } else {
      note.flashWrong();
      patron.frown();
      this.mistakes += 1;
      this.dramaChip.setValue(`Drama ${this.mistakes}/${RULES.maxMistakes}`, THEME.coral);
      this.dramaChip.pulse();
      this.cameras.main.shake(120, 0.004);
      this.showFeedback(`Wrong leak for ${patron.patronData.name}!`, THEME.coral);
    }

    this.checkEndConditions();
  }

  spawnBurst(x, y, color) {
    for (let i = 0; i < 8; i += 1) {
      const dot = this.add.circle(x, y, 4, color, 0.9).setDepth(DEPTH.fx);
      const angle = (Math.PI * 2 * i) / 8;
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * 40,
        y: y + Math.sin(angle) * 40,
        alpha: 0,
        duration: 320,
        onComplete: () => dot.destroy(),
      });
    }
  }

  showFeedback(message, color) {
    this.feedbackText.setText(message);
    this.feedbackText.setColor(color);
    this.feedbackText.setAlpha(1);
    this.tweens.killTweensOf(this.feedbackText);
    this.tweens.add({
      targets: this.feedbackText,
      alpha: 0,
      delay: 950,
      duration: 280,
    });
  }

  tickTimer() {
    if (this.isRoundOver) return;
    this.timeLeft -= 1;
    const color = this.timeLeft <= 10 ? THEME.coral : THEME.gold;
    this.timerChip.setValue(`Time ${this.timeLeft}s`, color);
    if (this.timeLeft <= 0) {
      this.endRound(false, 'Shift over — the café went quiet.');
    }
  }

  checkEndConditions() {
    if (this.deliveries >= RULES.winDeliveries) {
      this.endRound(true, 'You ran the perfect gossip shift!');
      return;
    }
    if (this.mistakes >= RULES.maxMistakes) {
      this.endRound(false, 'Too much drama. Management kicked you out.');
    }
  }

  endRound(didWin, message) {
    if (this.isRoundOver) return;
    this.isRoundOver = true;
    this.timerEvent?.remove(false);
    this.tables.forEach((t) => t?.setEnabled(false));
    this.patrons.forEach((p) => p?.disableInteractive());

    this.time.delayedCall(650, () => {
      this.scene.start('ResultScene', {
        didWin,
        message,
        deliveries: this.deliveries,
        mistakes: this.mistakes,
        timeLeft: Math.max(0, this.timeLeft),
      });
    });
  }
}
