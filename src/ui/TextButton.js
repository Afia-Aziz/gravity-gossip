import Phaser from 'phaser';
import { THEME } from '../config/gameConfig.js';

export default class TextButton extends Phaser.GameObjects.Container {

  constructor(scene, x, y, label, onClick, options = {}) {
    super(scene, x, y);

    const tint = options.tint ?? THEME.coralHex;
    this.bg = scene.add.image(0, 0, 'btn').setTint(tint);
    this.label = scene.add
      .text(0, 0, label, {
        fontFamily: THEME.fonts.body,
        fontSize: '26px',
        fontStyle: 'bold',
        color: THEME.cream,
      })
      .setOrigin(0.5);

    this.add([this.bg, this.label]);
    this.setSize(this.bg.width, this.bg.height);
    this.setInteractive(
      new Phaser.Geom.Rectangle(-this.bg.width / 2, -this.bg.height / 2, this.bg.width, this.bg.height),
      Phaser.Geom.Rectangle.Contains,
    );

    this.on('pointerover', () => this.setScale(1.04));
    this.on('pointerout', () => this.setScale(1));
    this.on('pointerdown', () => {
      this.setScale(0.97);
      if (typeof onClick === 'function') onClick();
    });
    this.on('pointerup', () => this.setScale(1.04));

    scene.add.existing(this);
  }
}
