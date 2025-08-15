# 📱 App React Native — Lista de Usuários (TanStack Query)

## 👥 Integrantes
- **Lucas Kenji Miyahira** — RM555368  
- **Rafael Rodrigues de Almeida** — RM557837

---

## 🎯 Objetivo
App em **React Native (Expo)** que consome a API pública `https://jsonplaceholder.typicode.com/users` e exibe **nome**, **e-mail** e **cidade** de cada usuário. Mostra estados de **carregamento** e **erro**, e permite **atualizar a lista**.

---

## ✅ Requisitos atendidos
- ⚙️ **TanStack Query** configurado (`QueryClient` + `QueryClientProvider`)
- 🔎 Uso do **`useQuery`** para buscar dados
- 🧾 Exibe **nome, e-mail e cidade**
- ⏳ Mensagem de **“Carregando usuários…”**
- ❌ Mensagem de **“Erro ao carregar usuários”**
- 🌐 Endpoint: `https://jsonplaceholder.typicode.com/users`

---

## 🧰 Pré-requisitos
- 🟩 **Node.js 18+**
- 📱 **Expo Go** no celular **ou** emulador Android/iOS

---

## ▶️ Como executar
1. Entre na pasta do projeto.  
2. Instale dependências: `npm install`  
3. Inicie: `npx expo start`  
4. Abra no **Expo Go** (QR Code) ou no emulador.

---

## 📂 Estrutura (resumo)
- `App.js` — ponto de entrada  
- `src/QueryClientProvider.js` — provider do TanStack Query  
- `src/HomeScreen.js` — tela com a lista  
- `src/hooks/useUsers.js` — hook de dados (useQuery)  
- `src/api/api.js` — acesso à API  
- `src/styles.js` — estilos (cards, cabeçalho, botões)

---

## 🌐 API
- 🔗 `https://jsonplaceholder.typicode.com/users` (GET)

---

## 📝 Observações
- Requer internet para carregar os dados.  
- Sem conexão, o app exibe **erro** e opção de **tentar novamente**.  
- Há botão **“Atualizar lista”** para recarregar manualmente.
