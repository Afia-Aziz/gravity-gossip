import Phaser from 'phaser';
import { DEPTH, THEME } from '../config/gameConfig.js';

export default class TableZone extends Phaser.GameObjects.Container {

  constructor(scene, seat, onFlip) {
    super(scene, seat.x, seat.y);

    this.tableId = seat.id;
    this.gravityDir = 1;
    this.onFlip = onFlip;
    this.enabled = true;

    const shadow = scene.add.ellipse(0, 36, 156, 30, THEME.shadow, 0.25);
    const base = scene.add.image(0, 10, 'table');
    this.glow = scene.add.rectangle(0, 8, 168, 96, THEME.tableGlow, 0).setStrokeStyle(3, THEME.tableGlow, 0);
    this.arrow = scene.add
      .text(0, -40, '↓', {
        fontFamily: THEME.fonts.body,
        fontSize: '28px',
        color: THEME.gold,
      })
      .setOrigin(0.5)
      .setAlpha(0.9);

    this.hint = scene.add
      .text(0, 52, 'TAP TABLE', {
        fontFamily: THEME.fonts.body,
        fontSize: '13px',
        fontStyle: 'bold',
        color: THEME.gold,
      })
      .setOrigin(0.5)
      .setAlpha(0.75);

    this.add([shadow, this.glow, base, this.arrow, this.hint]);
    this.setSize(176, 110);
    this.setDepth(DEPTH.table);
    this.setInteractive(
      new Phaser.Geom.Rectangle(-88, -30, 176, 110),
      Phaser.Geom.Rectangle.Contains,
    );

    this.on('pointerover', () => this.showHover(true));
    this.on('pointerout', () => this.showHover(false));
    this.on('pointerdown', () => this.flip());

    scene.add.existing(this);
  }

  showHover(active) {
    if (!this.enabled) return;
    this.glow.setAlpha(active ? 0.16 : 0);
    this.glow.setStrokeStyle(3, THEME.tableGlow, active ? 0.8 : 0);
  }

  getSeatPosition(slot = 0) {
    const offsets = [-40, 40, 0];
    return {
      x: this.x + (offsets[slot] ?? 0),
      y: this.y - 6,
    };
  }

  flip() {
    if (!this.enabled) return;

    this.gravityDir *= -1;
    this.arrow.setText(this.gravityDir === 1 ? '↓' : '↑');

    this.scene.tweens.add({
      targets: this,
      scaleY: { from: 0.9, to: 1 },
      duration: 160,
      ease: 'Back.easeOut',
    });

    this.glow.setAlpha(0.22);
    this.scene.tweens.add({
      targets: this.glow,
      alpha: 0,
      duration: 320,
    });

    this.onFlip?.(this);
  }

  setEnabled(value) {
    this.enabled = value;
    if (!value) this.disableInteractive();
  }

  pulseTutorial() {
    this.scene.tweens.add({
      targets: this.hint,
      alpha: { from: 0.35, to: 1 },
      scale: { from: 1, to: 1.08 },
      duration: 500,
      yoyo: true,
      repeat: 3,
    });
  }
}
