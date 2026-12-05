export class HubScene extends Phaser.Scene {
  constructor() {
    super('HubScene')
  }

  create() {
    this.cameras.main.setBackgroundColor('#17352e')
    this.registry.set('moedas', this.registry.get('moedas') || 0)
    this.registry.set('vidas', this.registry.has('vidas') ? this.registry.get('vidas') : 3)
    this.registry.set('habilidades', {
      escudo: false,
      velocidade: false,
      biblia: false,
      ...this.registry.get('habilidades')
    })

    this.add.rectangle(400, 300, 800, 600, 0x6e4a2b).setDepth(-3)
    this.add.rectangle(400, 530, 800, 140, 0x8e6b42).setDepth(-2)
    this.add.rectangle(400, 405, 800, 18, 0xb39162).setDepth(-1)

    this.add.text(400, 30, 'ALDEIA DA GALILEIA', {
      fontSize: '38px',
      color: '#ffe08a',
      fontStyle: 'bold'
    }).setOrigin(0.5)
    this.add.text(400, 68, 'Praça de comércio - prepare-se para a jornada', {
      fontSize: '17px',
      color: '#ffffff'
    }).setOrigin(0.5)

    this.balanceText = this.add.text(400, 100, '', {
      fontSize: '18px',
      color: '#ffffff'
    }).setOrigin(0.5)
    this.statusText = this.add.text(400, 126, '', {
      fontSize: '14px',
      color: '#ffe08a'
    }).setOrigin(0.5)
    this.infoText = this.add.text(400, 150, '', {
      fontSize: '12px',
      color: '#d8eee4'
    }).setOrigin(0.5)

    this.criarBarraca(100, 245, 0x456f55, 'VIDA EXTRA', 'Mais um coração', '20 moedas', () =>
      this.comprar('vida')
    )
    this.criarBarraca(300, 245, 0x3f6680, 'ESCUDO', 'Protege por 5 segundos', '50 moedas', () =>
      this.comprar('escudo')
    )
    this.criarBarraca(500, 245, 0x9a7437, 'VELOCIDADE', 'Corra muito mais rápido', '40 moedas', () =>
      this.comprar('velocidade')
    )
    this.criarBarraca(700, 245, 0x75558a, 'PALAVRA DE DEUS', 'Arma bíblica poderosa', '60 moedas', () =>
      this.comprar('biblia')
    )

    this.criarBotao(400, 535, 340, 64, 'ENTRAR NA FASE 1', () =>
      this.entrarNaFase()
    )
    this.add.text(400, 588, '← → mover  |  Shift correr  | Espaço/↑ pular | E escudo | F/J Palavra de Deus', {
      fontSize: '12px',
      color: '#ffffff'
    }).setOrigin(0.5)

    this.atualizarPainel()
    this.input.keyboard.on('keydown-ONE', () => this.comprar('vida'))
    this.input.keyboard.on('keydown-TWO', () => this.comprar('escudo'))
    this.input.keyboard.on('keydown-THREE', () => this.comprar('velocidade'))
    this.input.keyboard.on('keydown-FOUR', () => this.comprar('biblia'))
  }

  criarBarraca(x, y, cor, titulo, descricao, preco, acao) {
    this.add.triangle(x, y - 20, 0, 55, 85, 55, 42, 0, cor)
      .setStrokeStyle(3, 0xffe08a)
      .setOrigin(0.5)
    this.add.rectangle(x, y + 35, 82, 92, 0xd8c19a)
      .setStrokeStyle(3, 0x60432d)
    this.add.rectangle(x, y + 66, 70, 30, 0x60432d)

    const comerciante = this.add.circle(x - 18, y + 48, 10, 0xb97d4b)
      .setStrokeStyle(2, 0x5c3825)
    this.add.circle(x - 18, y + 35, 12, 0x6c3f27)
    this.add.rectangle(x - 18, y + 62, 28, 18, 0x315b48)

    const produto = this.add.rectangle(x + 20, y + 55, 24, 16, 0xf3dfaa)
      .setStrokeStyle(2, 0x60432d)
    this.add.line(x + 20, y + 55, -8, 0, 8, 0, 0x60432d, 1)
    produto.setInteractive({ useHandCursor: true })
    produto.on('pointerdown', acao)
    produto.on('pointerover', () => produto.setFillStyle(0xfff0b5))
    produto.on('pointerout', () => produto.setFillStyle(0xf3dfaa))

    this.add.text(x, y - 72, titulo, {
      fontSize: '13px',
      color: '#ffe08a',
      fontStyle: 'bold',
      align: 'center',
      wordWrap: { width: 170 }
    }).setOrigin(0.5)
    this.add.text(x, y + 96, descricao, {
      fontSize: '12px',
      color: '#ffffff',
      align: 'center',
      wordWrap: { width: 170 }
    }).setOrigin(0.5)

    const botaoPreco = this.add.rectangle(x, y + 125, 150, 38, 0x9b6b32)
      .setStrokeStyle(2, 0xffe08a)
      .setInteractive({ useHandCursor: true })
    botaoPreco.on('pointerdown', acao)
    botaoPreco.on('pointerover', () => botaoPreco.setFillStyle(0xb68143))
    botaoPreco.on('pointerout', () => botaoPreco.setFillStyle(0x9b6b32))
    this.add.text(x, y + 125, preco, {
      fontSize: '15px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5)
  }

  criarBotao(x, y, largura, altura, texto, acao) {
    const botao = this.add.rectangle(x, y, largura, altura, 0x9b6b32)
      .setStrokeStyle(3, 0xffe08a)
    botao.setInteractive({ useHandCursor: true })
    botao.on('pointerdown', acao)
    botao.on('pointerover', () => botao.setFillStyle(0xb68143))
    botao.on('pointerout', () => botao.setFillStyle(0x9b6b32))
    this.add.text(x, y, texto, {
      fontSize: '24px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5)
  }

  comprar(tipo) {
    const moedas = this.registry.get('moedas')
    const vidas = this.registry.get('vidas')
    const habilidades = this.registry.get('habilidades')
    const compras = {
      vida: { preco: 20, disponivel: vidas < 5 },
      escudo: { preco: 50, disponivel: !habilidades.escudo },
      velocidade: { preco: 40, disponivel: !habilidades.velocidade },
      biblia: { preco: 60, disponivel: !habilidades.biblia }
    }
    const compra = compras[tipo]

    if (!compra.disponivel) {
      this.statusText.setText(tipo === 'vida' ? 'Você já tem o máximo de vidas.' : 'Habilidade já comprada.')
      return
    }

    if (moedas < compra.preco) {
      this.statusText.setText('Moedas insuficientes para essa compra.')
      return
    }

    this.registry.set('moedas', moedas - compra.preco)
    if (tipo === 'vida') {
      this.registry.set('vidas', vidas + 1)
    } else {
      habilidades[tipo] = true
      this.registry.set('habilidades', habilidades)
    }

    this.statusText.setText('Compra realizada!')
    this.atualizarPainel()
  }

  atualizarPainel() {
    const habilidades = this.registry.get('habilidades')
    this.balanceText.setText(
      `${this.registry.get('moedas')} moedas  |  ${this.registry.get('vidas')} vidas`
    )
    this.infoText.setText(
      `Escudo: ${habilidades.escudo ? 'equipado' : 'à venda'}  |  ` +
      `Velocidade: ${habilidades.velocidade ? 'equipada' : 'à venda'}  |  ` +
      `Palavra de Deus: ${habilidades.biblia ? 'equipada' : 'à venda'}`
    )
  }

  entrarNaFase() {
    if (this.registry.get('vidas') <= 0) {
      this.statusText.setText('Compre uma vida para entrar na fase.')
      return
    }

    this.scene.start('GameScene')
  }
}
