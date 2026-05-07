# Conversor de Moedas

Projeto simples de conversão de moedas criado com HTML, CSS e JavaScript.

## 🚀 Sobre
Este projeto permite converter valores entre diferentes moedas usando taxas de câmbio definidas no código. A interface é responsiva e foi feita para demonstrar manipulação básica do DOM, formatação de números no JavaScript e uso de seletores em formulários.

## 💡 Funcionalidades
- Conversão entre Real, Dólar, Euro, Libra e Bitcoin
- Exibição do valor de origem formatado corretamente
- Atualização dinâmica de imagem e nome da moeda de origem
- Interface simples e limpa

## 📁 Estrutura do projeto
- `index.html` — layout da página
- `style.css` — estilos visuais
- `scripts.js` — lógica de conversão e atualização da interface
- `assets/` — imagens usadas no projeto

## 🛠️ Como usar
1. Abra `index.html` no navegador
2. Selecione a moeda de origem em "Converter de"
3. Selecione a moeda de destino em "Converter para"
4. Digite o valor
5. Clique em "Converter"

## 📌 Observações
- As taxas de câmbio estão fixas no arquivo `scripts.js`.
- Para atualizar as taxas, altere os valores das constantes:
  - `dolarToday`
  - `euroToday`
  - `libraToday`
  - `bitcoinToday`
  - `realToday`

## 🧩 Melhorias futuras
- Buscar cotações em tempo real via API
- Suporte a mais moedas
- Validação do campo de entrada para valores inválidos
- Adicionar tratamento de erros e mensagens para o usuário

## ✅ Tecnologias utilizadas
- HTML
- CSS
- JavaScript

---
