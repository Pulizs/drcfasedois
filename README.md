# Quiz DeMolay

Um aplicativo interativo de quiz sobre a Ordem DeMolay, construído com HTML, CSS e JavaScript puro.

## 🎯 Características

- **Interface responsiva e moderna** com Bootstrap 5
- **10 perguntas sobre a Ordem DeMolay** com explicações
- **Rastreamento de progresso** em tempo real
- **Sistema de pontuação** automático
- **Resultados detalhados** com análise de desempenho
- **Download de resultados** em formato texto
- **Compatibilidade com Firebase** para armazenar resultados (opcional)
- **Sem dependências backend** - funciona 100% no cliente

## 🚀 Como Usar

### Opção 1: GitHub Pages (Grátis)

1. **Crie um repositório GitHub** chamado `seu-usuario.github.io`

2. **Clone o repositório** para sua máquina:
   ```bash
   git clone https://github.com/seu-usuario/seu-usuario.github.io.git
   cd seu-usuario.github.io
   ```

3. **Copie os arquivos do projeto** para a pasta:
   - `index.html`
   - `styles.css`
   - `questions.js`
   - `script.js`

4. **Faça commit e push**:
   ```bash
   git add .
   git commit -m "Add DeMolay Quiz"
   git push origin main
   ```

5. **Acesse** em `https://seu-usuario.github.io`

### Opção 2: GitHub Pages com Pasta (Se não usar seu-usuario.github.io)

1. **Crie um repositório público** (exemplo: `demolay-quiz`)

2. **Ative GitHub Pages** nas configurações do repositório:
   - Vá em Settings → Pages
   - Selecione main branch como source
   - Salve as alterações

3. **Copie os arquivos** para a raiz do repositório ou em uma pasta `docs`

4. **Seu site estará em** `https://seu-usuario.github.io/demolay-quiz`

## 📝 Adicionando Novas Perguntas

Edite o arquivo `questions.js` e adicione perguntas ao array `quizData`:

```javascript
{
    id: 11,
    question: "Sua pergunta aqui?",
    options: [
        { text: "Resposta correta", correct: true },
        { text: "Resposta errada 1", correct: false },
        { text: "Resposta errada 2", correct: false },
        { text: "Resposta errada 3", correct: false }
    ],
    explanation: "Explicação da resposta correta"
}
```

## 🔥 Integrando com Firebase (Opcional)

### 1. Crie um projeto Firebase

- Acesse [Firebase Console](https://console.firebase.google.com/)
- Clique em "Adicionar Projeto"
- Siga as instruções e complete a criação

### 2. Configure o Realtime Database

- No console do Firebase, vá em Realtime Database
- Clique em "Criar banco de dados"
- Escolha o local e inicie no modo de teste
- Copie a URL do banco de dados

### 3. Atualize a configuração no `script.js`

Descomente a seção "Salvar resultados no Firebase" e adicione suas credenciais:

```javascript
const firebaseConfig = {
    apiKey: "SUA_API_KEY",
    authDomain: "seu-projeto.firebaseapp.com",
    databaseURL: "https://seu-projeto.firebaseio.com",
    projectId: "seu-projeto",
    storageBucket: "seu-projeto.appspot.com",
    messagingSenderId: "seu-message-sender-id",
    appId: "seu-app-id"
};
```

### 4. Configure as regras de segurança

No Firebase Console, vá em Realtime Database → Regras:

```json
{
  "rules": {
    "quiz-results": {
      ".write": true,
      ".read": true
    }
  }
}
```

⚠️ **Nota**: Em produção, implemente autenticação e regras mais restritivas!

## 📊 Visualizando Resultados no Firebase

1. Acesse o Firebase Console
2. Vá para Realtime Database
3. Os resultados aparecem em `quiz-results/`
4. Você pode exportar ou analisar os dados diretamente

## 🎨 Personalizando

### Cores
Edite as variáveis CSS em `styles.css`:
```css
:root {
    --primary-color: #0056b3;
    --secondary-color: #6c757d;
    --success-color: #28a745;
    --danger-color: #dc3545;
}
```

### Fontes
Procure por `font-family` em `styles.css` e altere conforme necessário.

### Estrutura HTML
Todos os elementos estão em `index.html` e são facilmente customizáveis.

## 📱 Responsividade

O quiz é totalmente responsivo e funciona em:
- Desktop (1920x1080 e maiores)
- Tablets (768px e maiores)
- Smartphones (320px e maiores)

## ✨ Melhorias Futuras

- [ ] Banco de dados com mais perguntas
- [ ] Diferentes níveis de dificuldade
- [ ] Sistema de ranking com Firebase
- [ ] Múltiplos temas/categorias
- [ ] Modo offline com Service Workers
- [ ] Análise de resultados em gráficos

## 📄 Licença

Livre para uso pessoal e educacional.

## 🤝 Contribuições

Sinta-se à vontade para sugerir melhorias ou reportar bugs!

---

**Desenvolvido com ❤️ para a Ordem DeMolay**
