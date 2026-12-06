# Gerador de Cartas Munchkin (versão simplificada)

Projeto de estudo em React + JavaScript + Vite. Esta versão trabalha com uma carta por vez, não usa serviços de IA, não exige conta e não possui galeria ou banco de dados.

## Requisitos
- Node.js 18 ou superior
- npm

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite (normalmente http://localhost:5173).

## Como gerar a carta
1. Escolha o tipo de carta.
2. Edite os campos.
3. Selecione uma ilustração no computador (opcional).
4. Clique em **Exportar carta em PNG**.

## Estrutura para estudar

- `src/App.jsx`: componente principal e estado da carta (`useState`).
- `src/components/CardForm.jsx`: campos, eventos e leitura de imagem local (`FileReader`).
- `src/components/CardPreview.jsx`: pré-visualização e exportação PNG.
- `src/data.js`: tipos de carta, valores iniciais e associação dos fundos.
- `src/styles.css`: aparência da aplicação e posicionamento dos elementos da carta.

A exportação é feita localmente com `html-to-image`. Os fundos de carta foram preservados a partir dos arquivos originais do projeto.
