# Copilot / AI Agent Instructions for this repository

**Objetivo rápido:** O repositório atual parece estar vazio ou não contém artefatos de código identificáveis na raiz. Estas instruções ajudam um agente a se tornar produtivo aqui: como descobrir o "big picture", onde procurar arquivos relevantes, quais comandos executar no Windows/PowerShell e que perguntas fazer ao mantenedor.

## Estado atual (detectado automaticamente)
- Caminho de trabalho: `c:\Users\NOTEBOOK\Desktop\calculadora`
- Não foram encontrados arquivos de instrução pré-existentes (`README.md`, `package.json`, `pyproject.toml`, etc.) no escopo da busca inicial.

## Prioridade do agente — passos imediatos (use como checklist)
1. Verificar presença de arquivos de linguagem/ build:
   - Procure por `README.md`, `requirements.txt`, `pyproject.toml`, `setup.py`, `package.json`, `pom.xml`, `build.gradle`, `Cargo.toml`, `main.py`, `src/`, `app/`.
   - Em PowerShell: `Get-ChildItem -Recurse -Force -File | Select-String -Pattern 'package.json|pyproject.toml|requirements.txt|README.md'`
2. Identificar linguagem/plataforma pelo arquivo encontrado e executar os comandos de build/test rápidos (exemplos abaixo).
3. Se nada for encontrado, pedir ao mantenedor: "Onde está o código fonte?" e sugerir que suba `README.md` com instruções de execução.

## Como inferir a arquitetura e o "porquê" (quando há código)
- Siga estes locais em ordem: `src/`, `app/`, `backend/`, `frontend/`, `services/`.
- Procure por arquivos de entrada: `main.*`, `app.py`, `index.js`, `Program.cs`. Esses indicam o ponto de execução principal.
- Procure por arquivos de infra/CI: `.github/workflows/*`, `Dockerfile`, `docker-compose.yml` para entender integrações e ambientes alvo.
- Exemplos de frases úteis para o commit/PR: "Detected `src/` with Python package — running `pytest` next".

## Comandos úteis por plataforma (PowerShell, Windows)
- Node/npm (se `package.json` existir):
  - Instalar: `npm install`
  - Testar: `npm test`
- Python (se `requirements.txt` / `pyproject.toml` / `setup.py` existirem):
  - Criar venv: `python -m venv .venv; .\.venv\Scripts\Activate.ps1`
  - Instalar: `pip install -r requirements.txt`
  - Testar (pytest): `pytest -q`
- Java (Maven/Gradle):
  - Maven: `mvn -q -DskipTests=false test`
  - Gradle: `gradlew test`
- Docker (se `Dockerfile`):
  - Build: `docker build -t repo-image .`

> Nota: Sempre execute esses comandos em PowerShell usando `;` para encadear quando necessário.

## Convenções detectáveis / instruções específicas para este repo
- Atualmente não há convenções detectáveis porque não há arquivos de código. Quando arquivos forem adicionados:
  - Mantenha entradas de execução em `README.md` na raíz.
  - Coloque serviços separados em subpastas com `README.md` locais (ex.: `backend/README.md`).
  - Use `src/` para código fonte em vez de colocar módulos na raiz.

## Integrações e pontos externos a checar
- Procurar `requirements.txt` / `package.json` para dependências externas.
- Procurar `*.env`, `secrets.*` ou referências a chaves — não tentar adivinhar segredos, apenas reportar e pedir ao mantenedor para fornecer instruções.
- Se houver `.github/workflows`, analise jobs para ver como CI roda (build, test, lint, release).

## Como escrever mudanças úteis neste repositório
- Se criar artefatos (ex.: adicionar `README.md`, pipeline CI), inclua instruções claras de execução em Windows PowerShell.
- Evite alterar estrutura sem aprovação do mantenedor; prefira abrir uma issue/PR com a proposta.

## Quando pedir orientação ao humano (bom template de pergunta)
- "Não encontrei código fonte neste repositório; qual é a pasta com o código?"
- "Qual linguagem/framework devo priorizar? (ex.: Python, Node, .NET)"
- "Deseja que eu crie um `README.md` inicial com comandos de build/test para Windows?"

---
Se desejar, eu posso:
- Atualizar este arquivo com exemplos concretos assim que você fornecer a árvore de arquivos ou um `README.md` existente.
- Criar um `README.md` básico com comandos de build/test para o ambiente Windows.

Por favor, informe se quer que eu modifique o texto (adicionar mais detalhes de linguagem específica ou exemplos de comandos).