import Phaser from 'phaser';
import { DEPTH } from '../config/gameConfig.js';
import { getGossip } from '../systems/RoundBuilder.js';

export default class SecretNote extends Phaser.GameObjects.Container {

  constructor(scene, x, y, gossipId, tableIndex) {
    super(scene, x, y);

    this.gossipId = gossipId;
    this.tableIndex = tableIndex;
    this.isFlying = false;
    this.isDelivered = false;

    const meta = getGossip(gossipId);


    const card = scene.add.image(2, 0, 'secret').setDisplaySize(58, 44);
    const stripe = scene.add.rectangle(-24, 0, 8, 36, meta.accent).setStrokeStyle(1, 0x2a211c, 0.35);
    const icon = scene.add.image(4, 0, meta.iconKey).setDisplaySize(30, 30);

    this.add([card, stripe, icon]);
    this.setSize(64, 48);
    this.setDepth(DEPTH.secret);
    scene.add.existing(this);
    this.startIdle(y);
  }

  startIdle(baseY = this.y) {
    this.scene.tweens.killTweensOf(this);
    this.y = baseY;
    this.scene.tweens.add({
      targets: this,
      y: baseY - 5,
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });
  }

  setTable(tableIndex, x, y) {
    this.tableIndex = tableIndex;
    this.isFlying = false;
    this.setPosition(x, y);
    this.startIdle(y);
  }

  markDelivered() {
    this.isDelivered = true;
    this.scene.tweens.killTweensOf(this);
    this.scene.tweens.add({
      targets: this,
      scale: 0,
      alpha: 0,
      duration: 240,
      ease: 'Back.easeIn',
      onComplete: () => this.setVisible(false),
    });
  }

  flashWrong() {
    this.scene.tweens.add({
      targets: this,
      angle: { from: -10, to: 10 },
      duration: 60,
      yoyo: true,
      repeat: 3,
      onComplete: () => {
        this.angle = 0;
      },
    });
  }
}
