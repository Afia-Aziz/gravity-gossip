import Phaser from 'phaser';
import { BASE64_ASSETS } from '../assets/base64Assets.js';
import { THEME } from '../config/gameConfig.js';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.cameras.main.setBackgroundColor(THEME.bgTop);

    const { width, height } = this.scale;
    const bar = this.add.rectangle(width / 2, height / 2, 280, 10, 0x4a3428).setOrigin(0.5);
    const fill = this.add.rectangle(width / 2 - 140, height / 2, 0, 10, THEME.goldHex).setOrigin(0, 0.5);
    this.add
      .text(width / 2, height / 2 - 36, 'Brewing gossip…', {
        fontFamily: THEME.fonts.body,
        fontSize: '22px',
        color: THEME.cream,
      })
      .setOrigin(0.5);

    this.load.on('progress', (value) => {
      fill.width = 280 * value;
    });

    Object.entries(BASE64_ASSETS).forEach(([key, dataUri]) => {
      this.load.image(key, dataUri);
    });

    void bar;
  }

  create() {
    this.scene.start('MenuScene');
  }
}
