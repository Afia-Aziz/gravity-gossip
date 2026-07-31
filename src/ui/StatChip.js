import Phaser from 'phaser';
import { DEPTH, THEME } from '../config/gameConfig.js';

export default class StatChip extends Phaser.GameObjects.Container {

  constructor(scene, x, y, label, color, align = 'left') {
    super(scene, x, y);

    this.bg = scene.add.rectangle(0, 0, 170, 44, THEME.panel, 0.92).setStrokeStyle(2, THEME.goldHex, 0.35);
    this.valueText = scene.add
      .text(0, 0, label, {
        fontFamily: THEME.fonts.body,
        fontSize: '20px',
        fontStyle: 'bold',
        color,
      })
      .setOrigin(0.5);

    this.add([this.bg, this.valueText]);
    this.setDepth(DEPTH.hud);

    if (align === 'left') this.setPosition(x + 85, y);
    if (align === 'right') this.setPosition(x - 85, y);
    if (align === 'center') this.setPosition(x, y);

    scene.add.existing(this);
  }

  setValue(text, color) {
    this.valueText.setText(text);
    if (color) this.valueText.setColor(color);
  }

  pulse() {
    this.scene.tweens.add({
      targets: this,
      scale: { from: 1, to: 1.08 },
      duration: 120,
      yoyo: true,
    });
  }
}
