import Phaser from 'phaser';
import { CTA_URL, GAME_HEIGHT, GAME_WIDTH, RULES, THEME } from '../config/gameConfig.js';
import TextButton from '../ui/TextButton.js';
import { openStoreUrl } from '../utils/mraid.js';

export default class ResultScene extends Phaser.Scene {
  constructor() {
    super('ResultScene');
  }


  create(data) {
    const { didWin, message, deliveries, mistakes, timeLeft } = data;

    const g = this.add.graphics();
    g.fillGradientStyle(THEME.bgTop, THEME.bgTop, THEME.bgBottom, THEME.bgBottom, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add
      .text(GAME_WIDTH / 2, 210, didWin ? 'YOU WIN' : 'GAME OVER', {
        fontFamily: THEME.fonts.display,
        fontSize: '64px',
        fontStyle: 'bold',
        color: didWin ? THEME.mint : THEME.coral,
      })
      .setOrigin(0.5);

    this.add
      .text(GAME_WIDTH / 2, 300, message, {
        fontFamily: THEME.fonts.body,
        fontSize: '23px',
        color: THEME.cream,
        align: 'center',
        wordWrap: { width: 560 },
      })
      .setOrigin(0.5);

    const panel = this.add
      .rectangle(GAME_WIDTH / 2, 470, 520, 180, THEME.panel, 0.92)
      .setStrokeStyle(2, THEME.goldHex, 0.4);

    this.add
      .text(
        GAME_WIDTH / 2,
        470,
        [
          `Secrets delivered: ${deliveries}/${RULES.winDeliveries}`,
          `Drama leaks: ${mistakes}/${RULES.maxMistakes}`,
          `Time left: ${timeLeft}s`,
        ].join('\n'),
        {
          fontFamily: THEME.fonts.body,
          fontSize: '22px',
          color: THEME.gold,
          align: 'center',
          lineSpacing: 10,
        },
      )
      .setOrigin(0.5);

    void panel;

    new TextButton(this, GAME_WIDTH / 2, 700, 'PLAY AGAIN', () => {
      this.scene.start('GameScene');
    });

    new TextButton(
      this,
      GAME_WIDTH / 2,
      800,
      'INSTALL',
      () => openStoreUrl(CTA_URL),
      { tint: THEME.goldHex },
    );

    this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT - 70, 'Each replay shuffles guests, looks, and secrets.', {
        fontFamily: THEME.fonts.body,
        fontSize: '15px',
        color: THEME.creamMuted,
      })
      .setOrigin(0.5);

    this.cameras.main.fadeIn(180, 36, 23, 17);
  }
}
