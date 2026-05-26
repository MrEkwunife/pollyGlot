# PollyGlot 🦜

**Perfect Translation Everytime** — A modern web application for real-time language translation powered by AI.

Translate between English and multiple languages (French, Spanish, Japanese) with a clean, intuitive chat-like interface.

## Features

✨ **Real-time Translation** — Get instant translations via OpenAI/Groq API  
🌍 **Multiple Languages** — Support for French, Spanish, and Japanese  
💬 **Chat-like Interface** — Messages scroll naturally like modern chat apps  
⚡ **Full-stack TypeScript** — Type-safe development from frontend to backend  
🎨 **Responsive Design** — Beautiful UI that works on all devices  
🔄 **Conversation History** — Maintains context for better translations  

## Tech Stack

- **Frontend:** TypeScript, Vite, HTML5, CSS3
- **Backend:** Express.js, TypeScript
- **Full-Stack Framework:** Vite-Express
- **AI Provider:** OpenAI/Groq API
- **Runtime:** Node.js
- **Package Manager:** Yarn

## Prerequisites

- Node.js 18+ and Yarn
- API key from [OpenAI](https://platform.openai.com/api-keys) or [Groq](https://console.groq.com/keys)

## Installation

1. **Clone the repository:**
```bash
git clone https://github.com/MrEkwunife/pollyGlot.git
cd pollyGlot
```

2. **Install dependencies:**
```bash
yarn install
```

3. **Set up environment variables:**
Copy `.env.example` to `.env` and add your API credentials:
```bash
cp .env.example .env
```

Edit `.env`:
```env
AI_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
AI_KEY=your-api-key-here
```

## Development

Run the development server:
```bash
yarn dev
```

The app will be available at `http://localhost:3000`

- **Frontend** auto-reloads on changes
- **Backend** uses nodemon for hot-reload

## Building

Create a production build:
```bash
yarn build
```

Run production build:
```bash
yarn start
```

## Project Structure

```
pollygot/
├── src/
│   ├── client/          # Frontend code
│   │   ├── main.ts      # Client entry & event handlers
│   │   ├── style.css    # Styling
│   │   ├── vite-env.d.ts
│   │   └── tsconfig.json
│   └── server/          # Backend code
│       ├── main.ts      # Express server & API endpoints
│       ├── utils.ts     # Environment validation
│       └── (no separate tsconfig needed)
├── public/              # Static assets
├── index.html           # Main HTML
├── package.json
├── tsconfig.json        # Root TypeScript config
├── .env.example         # Environment variables template
└── README.md
```

## API Endpoints

### POST `/api/translate`

Translate text to a target language.

**Request:**
```json
{
  "text": "How are you?",
  "country": "french"
}
```

**Response:**
```json
{
  "translation": "Comment allez-vous?"
}
```

**Supported languages:**
- `french` → French
- `spanish` → Spanish
- `japanese` → Japanese

## Key Learnings

### CSS Layout Pattern
The app uses a flexible layout where:
- Fixed height container enables scrolling
- Messages scroll while form stays at bottom
- CSS flex with `min-height: 0` enables scroll overflow

```css
.main { height: 59vh; display: flex; flex-direction: column; }
.messages { flex: 1; overflow-y: auto; }
.main-form { flex-shrink: 0; }
```

### TypeScript Config Separation
- **Root config:** Targets Node.js (includes `@types/node`)
- **Client config:** Targets browser (uses Bundler moduleResolution)
- Prevents Node.js-only APIs leaking into browser code

### Environment Management
- Server-side code only (src/server) can access `process.env`
- Client-side code gets environment through API responses
- Use `.env.example` for documentation without exposing secrets

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Railway
1. Go to https://railway.app
2. Connect GitHub repository
3. Add environment variables in dashboard
4. Deploy

### Render
1. Go to https://render.com
2. Create Web Service from GitHub
3. Configure environment variables
4. Deploy

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `AI_URL` | API base URL | `https://api.openai.com/v1` |
| `AI_MODEL` | Model name | `gpt-4o-mini` |
| `AI_KEY` | API key | `sk-...` |

⚠️ **Never commit `.env`** — Add to `.gitignore` and use platform dashboard for production secrets.

## Future Improvements

- [ ] Message streaming support (word-by-word display)
- [ ] More language options
- [ ] Message persistence (database)
- [ ] User authentication
- [ ] Translation history export
- [ ] Dark mode
- [ ] API rate limiting

## Contributing

Contributions welcome! Feel free to open issues and pull requests.

## License

MIT License — See LICENSE file for details

## Author

**Chimobi Ekwunife**  
[GitHub](https://github.com/MrEkwunife) | [LinkedIn](https://linkedin.com/in/chimobi-ekwunife)

---

Made with ❤️ using TypeScript, Vite, and Express