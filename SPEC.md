# SPEC.md — Crônicas da Arena

**Versão:** 1.0  
**Status:** Em desenvolvimento  
**Linguagem:** JavaScript  
**Tecnologias:** HTML5, CSS3 e Canvas 2D  
**Editor:** Visual Studio Code  
**Estilo visual:** Pixel Art  
**Gênero:** Sobrevivência / Ação / Fantasia medieval

---

# 1. Visão geral

Crônicas da Arena é um jogo de sobrevivência em uma arena 2D com temática de fantasia medieval.

O jogador controla um personagem equipado com uma espada mágica. Apesar de possuir uma espada, o personagem não utiliza ataques físicos convencionais: a espada funciona como um catalisador que dispara projéteis mágicos contra os inimigos.

O objetivo é sobreviver aos inimigos, derrotá-los e utilizar objetos coletáveis para obter poderes especiais.

O projeto também tem finalidade acadêmica: demonstrar conceitos de Programação Orientada a Objetos (POO) em JavaScript.

# 2. Direção visual

- Estilo pixel art.
- Perspectiva 2D vista de cima (top-down).
- Cenário de arena medieval.
- Personagens construídos inicialmente com formas geométricas e blocos de cores.
- Elementos visuais devem manter uma estética consistente.

## Personagem principal

Características visuais já estabelecidas:

- Corpo verde.
- Cabeça em tom de pele.
- Olhos pretos.
- Braços construídos com pequenos blocos diagonais.
- Espada posicionada à direita do personagem na representação inicial.

A aparência pode evoluir, mas deve preservar a identidade visual estabelecida.

# 3. Mecânicas do jogo

## 3.1. Movimentação

O jogador poderá movimentar o personagem utilizando:

| Tecla | Ação |
|---|---|
| W | Cima |
| A | Esquerda |
| S | Baixo |
| D | Direita |

O personagem não poderá ultrapassar os limites da arena.

A velocidade de movimentação deverá ser configurável.

## 3.2. Combate mágico

O jogador utiliza a espada como catalisador para disparar projéteis mágicos.

Funcionamento:

1. O jogador pressiona a tecla de ataque.
2. A espada emite um projétil mágico.
3. O projétil percorre a arena na direção do ataque.
4. Se atingir um inimigo, causa dano.
5. O projétil desaparece após atingir um inimigo ou quando sua duração termina.

**Decisões estabelecidas:**

- Tecla de ataque inicial: Espaço.
- Origem do projétil: espada do jogador.
- Direção inicial: última direção em que o jogador se movimentou.
- Dano inicial sugerido: 20.
- Recarga inicial sugerida: pequeno intervalo entre disparos.
- Duração inicial sugerida: 2 segundos.

Os valores sugeridos ainda podem ser ajustados durante os testes.

## 3.3. Classe ProjetilMagico

Responsável por representar e controlar cada projétil mágico.

Atributos previstos:

- Posição X e Y.
- Velocidade.
- Direção X e Y.
- Dano.
- Duração.
- Momento de criação.
- Raio ou dimensão visual.

Responsabilidades:

- Movimentação.
- Desenho no Canvas.
- Verificação de colisões.
- Controle de duração.
- Identificação de projéteis expirados.

A duração deverá ser controlada utilizando `performance.now()`, evitando depender da quantidade de frames executados.

Um projétil deverá desaparecer:
- Ao atingir um inimigo.
- Quando sua duração terminar.

Sair dos limites da arena não será, por si só, uma condição de desaparecimento.

## 3.4. Inimigos

Os inimigos deverão:

- Aparecer na arena.
- Perseguir ou tentar alcançar o jogador.
- Causar dano ao jogador quando acertá-lo.
- Possuir vida própria.
- Receber dano dos projéteis mágicos.
- Ser removidos do jogo quando derrotados.

Poderão existir diferentes tipos de inimigos.

## 3.5. Chefe

Deverá existir pelo menos um inimigo especial, com características diferentes dos inimigos comuns.

Possíveis características:
- Maior quantidade de vida.
- Maior dano.
- Velocidade diferenciada.
- Comportamento especial.

## 3.6. Sistema de vida

O jogador deverá possuir uma quantidade de vida.

- Receber dano reduz a vida.
- A vida não poderá ser inferior a zero.
- Quando chegar a zero, o jogador será derrotado.
- A derrota deverá provocar a transição para a tela de Game Over.

## 3.7. PowerUps

Deverá existir pelo menos um tipo de objeto coletável que conceda um poder especial.

Possibilidades:
- Recuperação de vida.
- Aumento temporário do dano.
- Aumento da velocidade.
- Alteração do projétil mágico.

Os efeitos definitivos ainda serão decididos.

# 4. Telas

O jogo deverá possuir três estados principais:

1. Tela inicial.
2. Tela de jogo.
3. Tela de Game Over.

## Tela inicial
- Nome do jogo.
- Breve apresentação.
- Botão para iniciar.

## Tela de jogo
- Arena.
- Jogador.
- Inimigos.
- Projéteis.
- Indicador de vida.
- Objetos coletáveis.

## Tela de Game Over
- Mensagem de derrota.
- Botão para reiniciar.

# 5. Arquitetura orientada a objetos

A arquitetura prevista é:

```text
Personagem
│
├── Jogador
│
└── Inimigo
     │
     └── Chefe

ProjetilMagico
PowerUp
Jogo
```

## Classes previstas

### Personagem
Classe base para personagens.

Responsabilidades:
- Posição.
- Dimensões.
- Vida.
- Recebimento de dano.
- Verificação de sobrevivência.

### Jogador
Herda de Personagem.

Responsabilidades:
- Movimentação.
- Ataque mágico.
- Controle da direção de ataque.
- Desenho do personagem.

Novo atributo já planejado:
- Velocidade.

### Inimigo
Herda de Personagem.

Responsabilidades:
- Movimentação.
- Perseguição.
- Ataque ou contato com o jogador.
- Recebimento de dano.

Novo atributo previsto:
- Dano de contato.

### Chefe
Herda de Inimigo.

Responsabilidades:
- Comportamento especial.
- Maior resistência.
- Ataques diferenciados.

Novo atributo previsto:
- Recompensa ou habilidade especial.

### ProjetilMagico
Responsável pelo ciclo de vida dos projéteis.

### PowerUp
Responsável pelos objetos coletáveis e seus efeitos.

### Jogo
Responsável pela coordenação geral:
- Inicialização.
- Atualização.
- Renderização.
- Controle das entidades.
- Gerenciamento das telas.
- Reinicialização.

# 6. Requisitos acadêmicos de POO

Os seguintes requisitos são obrigatórios.

| Requisito | Quantidade |
|---|---:|
| Classes filhas com herança | 3 |
| Novos atributos nas classes filhas | 3 |
| Métodos estáticos | 3 |
| Chamadas a super() nos construtores | 3 |
| Atributos privados em classes distintas | 3 |
| Pares de getters e setters | 3 |

## Plano de implementação

### Herança
- Jogador herda de Personagem.
- Inimigo herda de Personagem.
- Chefe herda de Inimigo.

### Polimorfismo
Implementar comportamentos sobrescritos nas classes filhas.

Exemplos:
- Movimentação do jogador.
- Movimentação do inimigo.
- Movimentação especial do chefe.

Quando um método sobrescrever o comportamento da classe pai, poderá utilizar `super.metodo()` para reaproveitar sua implementação.

**Observação técnica:** `super()` chama o construtor da classe pai; `super.metodo()` chama um método herdado. São operações diferentes e devem ser demonstradas corretamente.

### Atributos privados
Planejar pelo menos um atributo privado em cada uma de três classes distintas.

### Getters e setters
Implementar pelo menos três pares completos, permitindo consultar e modificar os atributos privados de maneira controlada.

### Métodos estáticos
Implementar três métodos estáticos úteis ao funcionamento do jogo, evitando métodos artificiais criados apenas para cumprir a avaliação.

# 7. Estrutura de arquivos

Estrutura planejada:

```text
jogo-arena/
│
├── index.html
├── style.css
│
├── js/
│   ├── main.js
│   ├── Personagem.js
│   ├── Jogador.js
│   ├── Inimigo.js
│   ├── Chefe.js
│   ├── ProjetilMagico.js
│   ├── PowerUp.js
│   └── Jogo.js
│
└── assets/
    ├── imagens/
    └── sons/
```

Os arquivos JavaScript utilizarão módulos ES6 (`import` e `export`).

# 8. Decisões técnicas

- Renderização utilizando Canvas 2D.
- Animação utilizando `requestAnimationFrame()`.
- Controle de teclado por eventos `keydown` e `keyup`.
- Colisões verificadas por coordenadas e dimensões dos objetos.
- Controle temporal com `performance.now()`.
- Organização por classes e módulos.
- CSS separado do JavaScript.
- Desenvolvimento local utilizando VS Code e Live Server.

# 9. Etapas de desenvolvimento

| Etapa | Descrição | Status |
|---|---|---|
| 1 | Estrutura HTML, CSS, Canvas e movimentação inicial | Concluída |
| 2 | Classes Personagem e Jogador | Em desenvolvimento |
| 3 | Classe Inimigo e perseguição | Pendente |
| 4 | Classe Chefe e polimorfismo | Pendente |
| 5 | Classe ProjetilMagico e ataques | Pendente |
| 6 | Colisões e dano | Pendente |
| 7 | Sistema de vida | Pendente |
| 8 | PowerUps | Pendente |
| 9 | Telas e Game Over | Parcialmente implementadas |
| 10 | Testes e ajustes | Pendente |
| 11 | Publicação no GitHub Pages | Pendente |
| 12 | PDF de entrega | Pendente |

# 10. Entrega acadêmica

A entrega deverá conter um PDF com:

- Link do repositório GitHub.
- Link do GitHub Pages.
- Link do StackBlitz, caso seja utilizado.

O projeto deverá estar funcional e cumprir todos os requisitos acadêmicos.

# 11. Regras de desenvolvimento

1. Preservar as decisões de mecânica já estabelecidas.
2. Não remover funcionalidades existentes sem necessidade.
3. Manter os arquivos organizados e separados por responsabilidade.
4. Explicar os conceitos de programação utilizados.
5. Implementar e testar cada etapa antes de avançar.
6. Evitar adicionar funcionalidades que não contribuam para o projeto ou sua avaliação.
7. Registrar novas decisões importantes nesta especificação.
8. Não considerar requisitos acadêmicos concluídos antes de verificar sua implementação.

# 12. Histórico de decisões

- O jogo será de fantasia medieval.
- O visual será pixel art.
- O personagem utilizará uma espada como catalisador mágico.
- Os ataques serão projéteis mágicos, não ataques físicos de espada.
- Os projéteis terão duração própria.
- Os projéteis desaparecerão ao atingir inimigos ou expirar.
- A direção dos ataques será inicialmente determinada pela última direção de movimentação.
- O desenvolvimento será feito em JavaScript puro, HTML e CSS, utilizando Canvas 2D.
