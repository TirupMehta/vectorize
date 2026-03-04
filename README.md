<div align="center">
  <h1>🚀 Vectorize AI Gateway</h1>
  <p><strong>A production-ready, zero-configuration gateway for LLM APIs.</strong></p>
  <p>
    <a href="https://vectorize.in">Website</a>
    ·
    <a href="https://vectorize.in/docs">Documentation</a>
    ·
    <a href="https://vectorize.in/playground">Playground</a>
  </p>
</div>

<hr />

Vectorize is a developer-first AI API gateway designed to simplify access to powerful Large Language Models (LLMs) like Google's Gemini. It abstract away API key rotation, rate limiting, and caching so you can focus solely on building your application.

## 🌟 Key Features

- ⚡️ **Zero Setup Inference**: Access cutting-edge models immediately via a clean REST API.
- 🔑 **API Key Rotation**: Automatically load-balances requests across multiple underlying provider keys to prevent rate limits.
- 🛡️ **Rate Limiting & Security**: Built-in IP-based tracking and daily user quotas out-of-the-box.
- 🗄️ **Smart Caching**: Ultra-low latency Upstash Redis caching for repeated identical prompts.
- 📦 **Edge-Ready**: Built on Next.js 15 App Router, running securely on edge functions.

## 🚀 Quick Start

### 1. Get Your Free API Key
Visit **[vectorize.in](https://vectorize.in)** and simply enter your email. We instantly provision an API key starting with `vectorize_`.

### 2. Make an API Call
You can interact with Vectorize the exact same way you interact with standard LLM providers.

```bash
curl -X POST https://api.vectorize.in/v1/chat \
  -H "Authorization: Bearer YOUR_vectorize_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message": "Explain quantum computing in one sentence"}'
```

### 3. Application Integration (Node.js)
```javascript
const response = await fetch('https://api.vectorize.in/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_vectorize_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'What is the capital of France?',
    max_tokens: 1000
  })
});

const data = await response.json();
console.log(data.response);
```

## 🛠️ Local Development

Vectorize is designed to be self-hosted effortlessly.

### Prerequisites
- Node.js 18+
- [Neon serverless Postgres](https://neon.tech/) database URL
- [Upstash Redis](https://upstash.com/) REST URL and Token
- One or more [Google Gemini](https://aistudio.google.com/) API Keys

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/TirupMehta/vectorize.git
   cd vectorize
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Copy the example template and fill in your secure credentials.
   ```bash
   cp .env.example .env
   ```

4. **Initialize the Database:**
   This creates the required tables (like `users` and `api_keys`) in your Neon PostgreSQL database.
   ```bash
   npm run db:setup
   ```

5. **Start Dev Server:**
   ```bash
   npm run dev
   ```

Your local gateway will now be running on `http://localhost:3000`.

## 📡 API Reference

#### `POST /api/v1/chat`
The primary inference endpoint. Sends a message to the AI and deducts from the user's quota.

#### `GET /api/user/stats`
Returns the user's current plan, quota, and remaining daily requests.

#### `GET /api/health`
System status endpoint verifying connections to Gemini, Neon, and Redis.

## 🏗️ Architecture Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Neon Serverless PostgreSQL
- **Caching & Limits:** Upstash Redis Serverless
- **AI Models:** Google Generative AI (Gemini 2.0 Flash)

## 🤝 Contributing
Contributions, issues, and feature requests are welcome!
Feel free to check out the [issues page](https://github.com/TirupMehta/vectorize/issues).

## 📄 License
This project is [MIT](LICENSE) licensed.

---
If you need any help, please reach out to **contact@vectorize.in**.
