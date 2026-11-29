# 🎮 DOOM Arcade — Desenvolvimento Assistido por IA e CI/CD

Uma experiência clássica de **DOOM rodando diretamente no navegador**, com uma interface personalizada no estilo arcade. Este repositório também é um experimento prático de **desenvolvimento colaborativo com GPT como assistente de programação**, utilizando branches, Pull Requests e validações automatizadas antes de integrar alterações à branch `main`.

<p align="center">
  <a href="https://andradevinicius742.github.io/doom-web/"><strong>▶ JOGAR DOOM ARCADE</strong></a>
</p>

<p align="center">
  <a href="https://github.com/AndradeVinicius742/doom-web/actions/workflows/ci.yml"><img src="https://github.com/AndradeVinicius742/doom-web/actions/workflows/ci.yml/badge.svg" alt="DOOM Web CI"></a>
  <a href="https://github.com/AndradeVinicius742/doom-web/actions/workflows/deploy.yml"><img src="https://github.com/AndradeVinicius742/doom-web/actions/workflows/deploy.yml/badge.svg" alt="Deploy no GitHub Pages"></a>
</p>

## 🚀 Objetivos do projeto

Este projeto possui dois objetivos principais:

1. **Executar e publicar DOOM no navegador**, mantendo o runtime original baseado em Emscripten/WebAssembly e desenvolvendo uma interface personalizada ao redor dele.
2. **Demonstrar um fluxo de desenvolvimento assistido por IA**, no qual o GPT auxilia na implementação e no raciocínio técnico, enquanto o GitHub oferece controle de versão, revisão e verificações automatizadas antes que as alterações cheguem à branch principal.

A proposta não é permitir que uma IA faça alterações sem supervisão. A ideia é utilizá-la como parceira de desenvolvimento dentro de um processo em que cada mudança possa ser inspecionada, validada e aprovada por uma pessoa.

## 🕹️ Projeto publicado

**[▶ Acessar DOOM Arcade no GitHub Pages](https://andradevinicius742.github.io/doom-web/)**

## 🧰 Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| C / DOOM Generic | Runtime original do jogo |
| Emscripten | Compilação do código nativo para a web |
| WebAssembly (WASM) | Execução da engine no navegador |
| JavaScript | Integração do runtime e interações da interface |
| HTML5 Canvas | Área de renderização do jogo |
| HTML / CSS | Interface arcade e layout responsivo |
| GitHub Actions | Validação automatizada e publicação |
| GPT | Assistente de IA para planejamento, apoio à implementação e análise técnica |

## 🔄 Como funciona o fluxo de desenvolvimento

As alterações são desenvolvidas em uma branch separada. Em seguida, é aberto um Pull Request direcionado à `main`. Nesse momento, as mudanças podem ser revisadas e o workflow de CI executa as verificações configuradas. A integração acontece somente depois da revisão e aprovação humana.

```mermaid
flowchart TD
    A[Demanda ou melhoria] --> B[Planejamento e implementação com apoio do GPT]
    B --> C[Branch de funcionalidade ou documentação]
    C --> D[Pull Request para main]
    D --> E[Validação automatizada com GitHub Actions]
    E --> F{Verificações aprovadas e código revisado?}
    F -- Não --> G[Corrigir pontos encontrados e atualizar a branch]
    G --> D
    F -- Sim --> H[Aprovação humana e merge]
    H --> I[Workflow de publicação]
    I --> J[GitHub Pages]
```

### 🤖 GPT como assistente de desenvolvimento

O GPT é utilizado como um assistente colaborativo durante diferentes etapas do desenvolvimento. De acordo com a necessidade, ele pode ajudar a:

- Dividir uma funcionalidade ou melhoria em etapas de implementação.
- Explicar o código existente e sugerir alterações.
- Elaborar ou modificar HTML, CSS, JavaScript e workflows do GitHub Actions.
- Investigar erros e ajudar a interpretar os resultados das validações.
- Preparar a documentação e descrever as mudanças propostas em um Pull Request.

**A decisão final continua sendo humana.** O desenvolvedor define o objetivo, revisa as alterações (*diff*), testa o resultado e decide se o Pull Request deve ser integrado. O apoio do GPT não substitui a revisão de código nem a responsabilidade sobre o projeto.

### 🌿 Estratégia de branches e Pull Requests

- `main`: branch estável, utilizada como base da versão publicada.
- `feat/*`, `docs/*` e outras branches específicas: desenvolvimento isolado de funcionalidades e mudanças.
- **Pull Requests:** ponto de revisão das alterações antes da integração à `main`.
- **GitHub Actions:** executa verificações automatizadas e fornece retorno sobre as mudanças propostas.

O workflow de CI está configurado para executar em Pull Requests direcionados à `main`, além de pushes para `main` e `feat/**`. A decisão de integração permanece sob revisão humana. Para tornar a aprovação das verificações um requisito obrigatório de merge, é necessário configurar uma regra de proteção de branch ou um *ruleset* para a `main`.

## ⚙️ GitHub Actions

O projeto utiliza dois workflows para automatizar etapas diferentes do processo.

### 1. 🧪 DOOM Web CI — Validação

Arquivo: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

Executa validações em pushes para `main` e `feat/**`, Pull Requests direcionados à `main` e também pode ser iniciado manualmente.

Verificações atuais:

- **Sintaxe JavaScript:** executa `node --check` em `doomgeneric.js` e `assets/js/interface.js`.
- **Arquivos obrigatórios:** verifica se os arquivos HTML, CSS, JavaScript e os arquivos do runtime Emscripten existem e não estão vazios.
- **Assinatura WebAssembly:** verifica o cabeçalho mágico do arquivo WASM (`\\x00asm`).
- **Referências no HTML:** confere se a página referencia o runtime do jogo, o canvas e a folha de estilos.

### 2. 🚀 Deploy — Publicação no GitHub Pages

Arquivo: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

É executado quando alterações são enviadas para a branch `main` ou quando iniciado manualmente. O workflow configura o GitHub Pages, prepara e envia os arquivos do site como artefato e realiza a publicação.

Essa separação mantém validação e publicação como etapas distintas: a CI verifica o projeto, enquanto o workflow de deploy publica a versão que chegou à `main`.

> **Limitações da pipeline atual:** os workflows realizam verificações estruturais e de sintaxe. Ainda não executam testes automatizados de gameplay, testes ponta a ponta em navegador (*end-to-end*), análise de vulnerabilidades de dependências ou análise estática de segurança de aplicações (SAST).

## 💻 Executar localmente

O runtime Emscripten carrega os arquivos WebAssembly por HTTP. Por isso, execute um servidor local em vez de abrir o `index.html` diretamente pelo sistema de arquivos.

Com Python 3 instalado, execute na raiz do repositório:

```bash
python3 -m http.server 8000
```

Depois, acesse [http://localhost:8000](http://localhost:8000) no navegador.

## 🎮 Controles

| Ação | Tecla |
|---|---|
| Movimentar | W A S D / Setas |
| Girar | Setas esquerda/direita ou mouse |
| Atirar | Ctrl / Botão esquerdo do mouse |
| Usar / Abrir | Espaço |
| Correr | Shift |
| Menu | Esc |

Clique na tela do jogo antes de utilizar o teclado.

## 📁 Estrutura do repositório

```text
.
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── deploy.yml
├── assets/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── interface.js
├── index.html
├── doomgeneric.js
├── doomgeneric.wasm
├── doomgeneric.data
└── README.md
```

Os arquivos originais do runtime Emscripten permanecem na raiz do repositório. A reformulação da interface não recompila nem substitui os binários da engine do jogo.

## 🗺️ Próximos passos

- [x] Executar a versão de DOOM no navegador utilizando WebAssembly.
- [x] Criar uma interface personalizada no estilo arcade.
- [x] Adicionar validações com GitHub Actions.
- [x] Automatizar a publicação no GitHub Pages a partir da `main`.
- [x] Adotar um fluxo baseado em Pull Requests para revisar alterações antes do merge.
- [ ] Adicionar testes de verificação (*smoke tests*) ou testes ponta a ponta no navegador.
- [ ] Integrar análise de dependências e verificações de segurança à pipeline de CI.

## 📜 Créditos e aviso

DOOM é uma marca registrada da id Software. Este projeto de navegador, criado por fãs, não possui vínculo, aprovação ou patrocínio da id Software. O repositório tem finalidade técnica e educacional, como demonstração de desenvolvimento web, automação e colaboração assistida por IA.
