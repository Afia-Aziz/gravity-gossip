import Phaser from 'phaser';
import { DEPTH } from '../config/gameConfig.js';

export default class PropItem extends Phaser.GameObjects.Image {

  constructor(scene, x, y, textureKey, tableIndex) {
    super(scene, x, y, textureKey);
    this.tableIndex = tableIndex;
    this.isFlying = false;
    this.setDepth(DEPTH.prop);
    scene.add.existing(this);
  }

  setTable(tableIndex, x, y) {
    this.tableIndex = tableIndex;
    this.isFlying = false;
    this.setPosition(x, y);
  }
}
