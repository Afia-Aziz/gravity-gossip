import Phaser from 'phaser';
import { DEPTH, THEME } from '../config/gameConfig.js';
import { getGossip } from '../systems/RoundBuilder.js';

export default class Patron extends Phaser.GameObjects.Container {

  constructor(scene, patronData, onShare) {
    super(scene, patronData.x, patronData.y - 118);

    this.patronData = patronData;
    this.tableIndex = patronData.seatId;
    this.wants = patronData.wants;
    this.isSatisfied = false;
    this.onShare = onShare;

    const { appearance, name } = patronData;
    this.buildBody(appearance);
    this.buildWantBubble();

    this.nameTag = scene.add
      .text(0, 72, name, {
        fontFamily: THEME.fonts.body,
        fontSize: '18px',
        fontStyle: 'bold',
        color: THEME.cream,
      })
      .setOrigin(0.5);

    this.shareHint = scene.add
      .text(0, 96, 'TAP GUEST', {
        fontFamily: THEME.fonts.body,
        fontSize: '13px',
        fontStyle: 'bold',
        color: THEME.gold,
      })
      .setOrigin(0.5);

    this.add([this.nameTag, this.shareHint]);
    this.setSize(150, 200);
    this.setDepth(DEPTH.patron);
    this.setInteractive(
      new Phaser.Geom.Rectangle(-75, -90, 150, 200),
      Phaser.Geom.Rectangle.Contains,
    );
    this.on('pointerdown', () => this.onShare?.(this));
    this.on('pointerover', () => {
      if (!this.isSatisfied) this.setScale(1.03);
    });
    this.on('pointerout', () => this.setScale(1));

    scene.add.existing(this);

    this.hintTween = scene.tweens.add({
      targets: this.shareHint,
      alpha: { from: 0.4, to: 1 },
      duration: 700,
      yoyo: true,
      repeat: -1,
    });
  }

  buildBody(appearance) {
    const body = this.scene.add
      .rectangle(0, 30, 56, 60, appearance.shirtColor)
      .setStrokeStyle(2, 0x1a1410, 0.35);
    const head = this.scene.add.image(0, -12, appearance.skinKey);
    this.add([body, head]);
    this.drawHair(appearance);
    this.drawAccessory(appearance);
  }

  drawHair(appearance) {
    const color = appearance.hairColor;
    const style = appearance.hairStyle;
    const g = this.scene.add.graphics();
    g.fillStyle(color, 1);

    if (style === 'bob') {
      g.fillEllipse(0, -28, 54, 30);
      g.fillEllipse(-22, -8, 16, 28);
      g.fillEllipse(22, -8, 16, 28);
    } else if (style === 'short') {
      g.fillEllipse(0, -30, 48, 22);
    } else if (style === 'bun') {
      g.fillEllipse(0, -28, 50, 24);
      g.fillCircle(0, -46, 12);
    } else {

      g.fillEllipse(-6, -30, 50, 26);
      g.fillTriangle(-28, -20, -8, -42, 4, -18);
    }

    this.add(g);
  }

  drawAccessory(appearance) {
    const g = this.scene.add.graphics();
    const type = appearance.accessory;

    if (type === 'glasses') {
      g.lineStyle(3, 0x2a211c, 1);
      g.strokeCircle(-10, -12, 8);
      g.strokeCircle(10, -12, 8);
      g.lineBetween(-2, -12, 2, -12);
    } else if (type === 'earrings') {
      g.fillStyle(THEME.goldHex, 1);
      g.fillCircle(-22, 2, 4);
      g.fillCircle(22, 2, 4);
    } else if (type === 'bow') {
      g.fillStyle(0xff6b8a, 1);
      g.fillTriangle(-14, -40, 0, -28, -14, -22);
      g.fillTriangle(14, -40, 0, -28, 14, -22);
      g.fillCircle(0, -30, 4);
    } else if (type === 'cap') {
      g.fillStyle(0x3d7ea6, 1);
      g.fillEllipse(0, -36, 46, 18);
      g.fillRect(-8, -40, 30, 8);
    }

    this.add(g);
  }

  buildWantBubble() {
    const gossip = getGossip(this.wants);
    this.bubbleBorder = this.scene.add
      .rectangle(62, -40, 58, 48, 0xfff8ef)
      .setStrokeStyle(3, gossip.accent, 1);
    this.wantIcon = this.scene.add.image(62, -40, gossip.iconKey).setDisplaySize(30, 30);
    this.add([this.bubbleBorder, this.wantIcon]);
  }

  celebrate() {
    this.isSatisfied = true;
    this.bubbleBorder.setFillStyle(0xdcfce7, 1);
    this.bubbleBorder.setStrokeStyle(3, 0x166534, 1);
    this.wantIcon.setVisible(false);
    this.doneMark = this.scene.add
      .text(62, -40, '✓', {
        fontFamily: THEME.fonts.body,
        fontSize: '28px',
        fontStyle: 'bold',
        color: '#166534',
      })
      .setOrigin(0.5);
    this.add(this.doneMark);
    this.shareHint.setText('DONE');
    this.shareHint.setColor(THEME.mint);
    this.disableInteractive();
    this.hintTween?.stop();
    this.shareHint.setAlpha(1);

    this.scene.tweens.add({
      targets: this,
      scale: { from: 1, to: 1.1 },
      duration: 160,
      yoyo: true,
      repeat: 1,
    });
  }

  frown() {
    this.scene.tweens.add({
      targets: this,
      x: this.x + 7,
      duration: 45,
      yoyo: true,
      repeat: 4,
    });
  }
}
