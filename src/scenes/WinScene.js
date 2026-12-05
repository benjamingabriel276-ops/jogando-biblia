export class WinScene extends Phaser.Scene {
  constructor() {
    super('WinScene')
  }

  create() {
    this.cameras.main.setBackgroundColor('#2d5e2d')

    this.add.text(250, 180, 'PARABÉNS!', {
      fontSize: '48px',
      color: '#00ff00'
    })

    this.add.text(100, 280, 'VOCÊ COMPLETOU A JORNADA!', {
      fontSize: '32px',
      color: '#ffffff'
    })

    this.add.text(120, 420, 'PRESSIONE ESPAÇO PARA VOLTAR AO ACAMPAMENTO', {
      fontSize: '24px',
      color: '#ffff00'
    })

    this.input.keyboard.once('keydown-SPACE', () =>
      this.scene.start('HubScene')
    )
    this.input.once('pointerdown', () => this.scene.start('HubScene'))
  }
}
