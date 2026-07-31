import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, RULES, THEME } from '../config/gameConfig.js';
import TextButton from '../ui/TextButton.js';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super('MenuScene');
  }

  create() {
    this.drawBackdrop();

    this.add
      .text(GAME_WIDTH / 2, 150, 'GRAVITY\nGOSSIP', {
        fontFamily: THEME.fonts.display,
        fontSize: '68px',
        fontStyle: 'bold',
        color: THEME.cream,
        align: 'center',
        lineSpacing: 6,
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 300, 'A café where secrets obey gravity.', {
        fontFamily: THEME.fonts.body,
        fontSize: '22px',
        color: THEME.gold,
      })
      .setOrigin(0.5);

    const panel = this.add
      .rectangle(GAME_WIDTH / 2, 620, 600, 420, THEME.panel, 0.94)
      .setStrokeStyle(2, THEME.panelStroke, 0.45);

    this.add
      .text(GAME_WIDTH / 2, 450, 'HOW TO PLAY', {
        fontFamily: THEME.fonts.body,
        fontSize: '24px',
        fontStyle: 'bold',
        color: THEME.gold,
      })
      .setOrigin(0.5);

    const instructions = [
      '1. Each guest wants a secret (icon in their bubble).',
      '2. TAP a TABLE to flip its local gravity.',
      '3. Notes launch to the paired table above/below.',
      '4. TAP a GUEST to share the note on their table.',
      '',
      `Win — deliver ${RULES.winDeliveries} correct secrets`,
      `Lose — ${RULES.maxMistakes} wrong shares or time runs out`,
      '',
      'Guests, looks, and layouts shuffle every shift.',
    ].join('\n');

    this.add
      .text(GAME_WIDTH / 2, 640, instructions, {
        fontFamily: THEME.fonts.body,
        fontSize: '19px',
        color: THEME.cream,
        align: 'left',
        lineSpacing: 7,
        wordWrap: { width: 520 },
      })
      .setOrigin(0.5);

    void panel;

    const start = new TextButton(this, GAME_WIDTH / 2, 1080, 'START SHIFT', () => {
      this.cameras.main.fadeOut(180, 36, 23, 17);
      this.cameras.main.once('camerafadeoutcomplete', () => this.scene.start('GameScene'));
    });

    this.tweens.add({
      targets: start,
      scale: { from: 1, to: 1.05 },
      duration: 700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT - 36, 'Works on phone · tablet · desktop', {
        fontFamily: THEME.fonts.body,
        fontSize: '14px',
        color: THEME.creamMuted,
      })
      .setOrigin(0.5);
  }

  drawBackdrop() {
    const g = this.add.graphics();
    g.fillGradientStyle(THEME.bgTop, THEME.bgTop, THEME.bgBottom, THEME.bgBottom, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    for (let i = 0; i < 20; i += 1) {
      g.fillStyle(0x000000, 0.07);
      g.fillEllipse(40 + (i % 5) * 140, 60 + Math.floor(i / 5) * 70, 64, 16);
    }
  }
}
