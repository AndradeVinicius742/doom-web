# 🎮 DOOM Arcade — Desenvolvimento Colaborativo com IA e CI/CD

Um projeto que coloca **DOOM para rodar diretamente no navegador**, com uma interface personalizada no estilo arcade. Além do jogo, este repositório registra uma experiência prática de desenvolvimento em conjunto: a implementação inicial e o primeiro deploy foram realizados pelo desenvolvedor; em uma etapa posterior, o GPT foi utilizado como assistente para evoluir o design, criar automações de CI/CD e documentar o fluxo de trabalho.

<p align="center">
  <a href="https://andradevinicius742.github.io/doom-web/"><strong>▶ JOGAR DOOM ARCADE</strong></a>
</p>

<p align="center">
  <a href="https://github.com/AndradeVinicius742/doom-web/actions/workflows/ci.yml"><img src="https://github.com/AndradeVinicius742/doom-web/actions/workflows/ci.yml/badge.svg" alt="DOOM Web CI"></a>
  <a href="https://github.com/AndradeVinicius742/doom-web/actions/workflows/deploy.yml"><img src="https://github.com/AndradeVinicius742/doom-web/actions/workflows/deploy.yml/badge.svg" alt="Deploy no GitHub Pages"></a>
</p>

## 🚀 Sobre o projeto

O projeto começou com o objetivo de executar DOOM no navegador. A implementação do jogo, a preparação do runtime para WebAssembly e a publicação da primeira versão no GitHub Pages foram realizadas pelo desenvolvedor.

Com a primeira versão já publicada, o GPT entrou como assistente em uma segunda etapa: ajudou a revisar e reformular a interface visual, implementar os componentes da experiência arcade e criar os workflows de CI/CD do GitHub Actions.

A proposta é demonstrar como uma pessoa desenvolvedora pode utilizar IA para acelerar tarefas específicas sem abrir mão do controle sobre o código: as alterações ficam em branches, passam por Pull Requests e podem ser verificadas automaticamente antes de chegar à `main`.

## 🕹️ Projeto publicado

**[▶ Acessar DOOM Arcade no GitHub Pages](https://andradevinicius742.github.io/doom-web/)**

## 🧰 Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| DOOM Generic | Base do port do jogo |
| C / Emscripten | Código do jogo e compilação para a plataforma web |
| WebAssembly (WASM) | Execução do runtime no navegador |
| JavaScript | Integração do runtime e interações da interface |
| HTML5 Canvas | Área de renderização do jogo |
| HTML / CSS | Interface arcade e layout responsivo |
| GitHub | Repositório, branches e Pull Requests |
| GitHub Actions | Validação automatizada e publicação |
| GPT | Assistente utilizado na evolução do design, criação das automações e documentação |

## 👥 Divisão das contribuições

O desenvolvimento foi realizado em etapas, com responsabilidades distintas.

### 👨‍💻 Desenvolvedor — implementação inicial do jogo

- Preparação do ambiente de desenvolvimento no Garuda Linux.
- Preparação e implementação da versão do DOOM Generic para execução no navegador.
- Trabalho com a compilação do projeto para WebAssembly utilizando Emscripten.
- Organização dos arquivos necessários para executar o jogo no browser.
- Configuração do GitHub Pages e realização do primeiro deploy.
- Testes iniciais para validar que o jogo estava funcionando na versão publicada.

### 🤖 GPT — evolução da interface e automação

Depois que a primeira versão já estava publicada, o GPT foi utilizado como assistente para:

- Analisar a estrutura existente do projeto.
- Corrigir e reformular o design, criando a experiência visual no estilo arcade.
- Implementar ajustes na interface utilizando HTML, CSS e JavaScript.
- Criar o workflow de CI para validar alterações.
- Criar o workflow de CD para automatizar a publicação no GitHub Pages.
- Apoiar a investigação de erros, a revisão das mudanças e a documentação do projeto.

**A autoria e a responsabilidade pelo projeto continuam com o desenvolvedor.** O GPT atuou como ferramenta de apoio em tarefas delimitadas; as alterações são revisadas e a decisão de integrá-las é humana.

## 🔄 Fluxo de desenvolvimento colaborativo

O fluxo adotado para as melhorias assistidas por IA evita fazer alterações diretamente na branch principal. O trabalho é feito em uma branch separada e proposto por Pull Request. As verificações automatizadas ajudam a identificar problemas antes da integração.

```mermaid
flowchart TD
    A[Desenvolvedor implementa o DOOM] --> B[Compilação para WebAssembly]
    B --> C[Primeiro deploy no GitHub Pages]
    C --> D[GPT auxilia na evolução do design]
    D --> E[GPT auxilia na criação dos workflows CI/CD]
    E --> F[Alterações em branch separada]
    F --> G[Pull Request para main]
    G --> H[GitHub Actions executa as validações]
    H --> I{Validações e revisão concluídas?}
    I -- Não --> J[Ajustes na branch]
    J --> G
    I -- Sim --> K[Aprovação humana e merge]
    K --> L[Deploy no GitHub Pages]
```

### 🤖 Como o GPT participa do desenvolvimento

O GPT funciona como um assistente técnico, não como substituto do desenvolvedor. Neste projeto, sua participação foi concentrada na etapa posterior ao primeiro deploy.

O uso do assistente inclui:

- Entender a estrutura e o funcionamento do código existente.
- Propor e implementar melhorias na interface.
- Criar e ajustar arquivos de automação do GitHub Actions.
- Ajudar a interpretar erros e resultados das validações.
- Preparar documentação técnica e descrições de Pull Requests.

O desenvolvedor define o que será feito, acompanha a implementação, revisa o *diff*, testa o resultado e decide se as alterações serão integradas à `main`.

### 🌿 Branches e Pull Requests

- `main`: branch principal, que representa a versão estável do projeto.
- `feat/*`: branches para melhorias e novas funcionalidades.
- `docs/*`: branches para alterações de documentação.
- **Pull Requests:** permitem revisar as alterações antes do merge.
- **GitHub Actions:** executa verificações automatizadas e apresenta o resultado no Pull Request.

O workflow de CI está configurado para executar em Pull Requests direcionados à `main`, além de pushes para `main` e `feat/**`. A aprovação humana continua fazendo parte do processo. Para tornar as verificações aprovadas um requisito obrigatório de merge, é necessário configurar uma regra de proteção de branch ou um *ruleset* para a `main`.

## ⚙️ GitHub Actions — CI/CD

Foram criados dois workflows para automatizar etapas diferentes do ciclo de entrega.

### 1. 🧪 DOOM Web CI — Integração e validação

Arquivo: [`.github/workflows/ci.yml`](.github/workflows/ci.yml)

Executa validações em pushes para `main` e `feat/**`, Pull Requests direcionados à `main` e também pode ser iniciado manualmente.

Verificações atuais:

- **Sintaxe JavaScript:** executa `node --check` em `doomgeneric.js` e `assets/js/interface.js`.
- **Arquivos obrigatórios:** verifica se os arquivos HTML, CSS, JavaScript e os arquivos do runtime Emscripten existem e não estão vazios.
- **Assinatura WebAssembly:** verifica o cabeçalho mágico do arquivo WASM (`\\x00asm`).
- **Referências no HTML:** confere se a página referencia o runtime do jogo, o canvas e a folha de estilos.

### 2. 🚀 Deploy — Entrega contínua no GitHub Pages

Arquivo: [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

É executado quando alterações são enviadas para a branch `main` ou quando iniciado manualmente. O workflow configura o GitHub Pages, prepara e envia os arquivos do site como artefato e realiza a publicação.

A separação mantém as responsabilidades claras: a CI verifica aspectos do projeto, enquanto o workflow de deploy publica a versão integrada à `main`.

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

Os arquivos do runtime Emscripten permanecem na raiz do repositório. A evolução da interface não recompila nem substitui os binários do jogo.

## 🗺️ Próximos passos

- [x] Implementar e executar DOOM no navegador utilizando WebAssembly.
- [x] Publicar a primeira versão no GitHub Pages.
- [x] Evoluir a interface para o estilo arcade com apoio do GPT.
- [x] Criar validações com GitHub Actions.
- [x] Automatizar a publicação no GitHub Pages a partir da `main`.
- [x] Adotar Pull Requests para revisar alterações antes do merge.
- [ ] Adicionar testes de verificação (*smoke tests*) ou testes ponta a ponta no navegador.
- [ ] Integrar análise de dependências e verificações de segurança à pipeline de CI.

## 📜 Créditos e aviso

DOOM é uma marca registrada da id Software. Este projeto de navegador, criado para fins técnicos e educacionais, não possui vínculo, aprovação ou patrocínio da id Software.
