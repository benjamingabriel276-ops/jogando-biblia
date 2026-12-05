import { GameScene } from '../scenes/GameScene.js'
import { HubScene } from '../scenes/HubScene.js'
import { WinScene } from '../scenes/WinScene.js'

export const gameConfig = {
  type: Phaser.AUTO,

  width: 800,
  height: 600,

  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },

  backgroundColor: '#000000',

  pixelArt: true,
  antialias: false,

  physics: {
    default: 'arcade',
    arcade: {
      debug: false
    }
  },

  scene: [HubScene, GameScene, WinScene]
}
