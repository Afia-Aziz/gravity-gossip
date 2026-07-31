import './style.css';
import Phaser from 'phaser';
import { GAME_HEIGHT, GAME_WIDTH, THEME } from './config/gameConfig.js';
import BootScene from './scenes/BootScene.js';
import GameScene from './scenes/GameScene.js';
import MenuScene from './scenes/MenuScene.js';
import ResultScene from './scenes/ResultScene.js';
import { whenMraidReady } from './utils/mraid.js';

function createGame() {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'app',
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: THEME.bgTop,
    banner: false,
    audio: {
      noAudio: true,
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME_WIDTH,
      height: GAME_HEIGHT,
      expandParent: true,
    },
    render: {
      antialias: true,
      roundPixels: true,
      powerPreference: 'high-performance',
    },
    scene: [BootScene, MenuScene, GameScene, ResultScene],
  });
}

whenMraidReady(() => {
  createGame();
});
