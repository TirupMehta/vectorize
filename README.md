# Vectorize AI Gateway

A production-ready AI API gateway that provides simple access to Google's Gemini AI models with built-in rate limiting, caching, and user management.

## Features

- 🚀 **Simple API**: Clean REST API with no complex setup
- 🔑 **API Key Management**: Automatic key generation and validation
- 📊 **Usage Tracking**: Detailed analytics and rate limiting
- ⚡ **Smart Caching**: Redis-based response caching
- 🔄 **Load Balancing**: Multiple API key rotation
- 📈 **Monitoring**: Built-in health checks and metrics
- 🎯 **Rate Limiting**: Plan-based usage limits
- 🔒 **Security**: IP-based limits and request validation

## Quick Start

### 1. Get Your API Key

Visit [vectorize.in](https://vectorize.in) and enter your email to get a free API key instantly.

### 2. Make Your First Request

\`\`\`bash
curl -X POST https://api.vectorize.in/v1/chat \
  -H "Authorization: Bearer YOUR_vectorize_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, how are you?"}'
\`\`\`

### 3. Integrate Into Your App

\`\`\`javascript
const response = await fetch('https://api.vectorize.in/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer YOUR_vectorize_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'Explain quantum computing',
    max_tokens: 1000
  })
});

const data = await response.json();
console.log(data.response);
\`\`\`

## Development Setup

### Prerequisites

- Node.js 18+
- Supabase account
- Upstash Redis account
- Google AI Studio API keys

### Environment Setup

1. Clone the repository:
\`\`\`bash
git clone https://github.com/your-username/vectorize-ai-gateway.git
cd vectorize-ai-gateway
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Copy environment variables:
\`\`\`bash
cp .env.example .env.local
\`\`\`

4. Fill in your environment variables in `.env.local`

5. Set up the database:
\`\`\`bash
npm run db:setup
\`\`\`

6. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

### Required Environment Variables

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Upstash Redis
KV_REST_API_URL=your_upstash_redis_url
KV_REST_API_TOKEN=your_upstash_redis_token

# Gemini API Keys
GEMINI_API_KEY_1=your_primary_gemini_api_key
GEMINI_API_KEY_2=your_secondary_gemini_api_key
GEMINI_API_KEY_3=your_tertiary_gemini_api_key
\`\`\`

## API Documentation

### Authentication

All requests require an API key in the Authorization header:
\`\`\`
Authorization: Bearer vectorize_your_api_key_here
\`\`\`

### Endpoints

#### POST /v1/chat

Send a message and receive an AI response.

**Request:**
\`\`\`json
{
  "message": "Your prompt here",
  "max_tokens": 1000,
  "temperature": 0.7
}
\`\`\`

**Response:**
\`\`\`json
{
  "response": "AI generated response",
  "tokens_used": 150,
  "model": "gemma-3-27b-it",
  "timestamp": "2024-01-15T10:30:00Z",
  "cached": false,
  "remaining_requests": 85
}
\`\`\`

#### GET /api/user/stats

Get your usage statistics.

**Response:**
\`\`\`json
{
  "api_key": "vectorize_...",
  "plan": "free",
  "requests_used": 15,
  "requests_limit": 100,
  "created_at": "2024-01-15T10:30:00Z"
}
\`\`\`

### Rate Limits

- **Free**: 100 requests per day
- **Pro**: 2,000 requests per week (Coming Soon)
- **Unlimited**: No daily limits, 100 req/min cap (Coming Soon)

### Error Codes

- `400` - Bad Request (invalid parameters)
- `401` - Unauthorized (invalid API key)
- `429` - Rate Limited (quota exceeded)
- `500` - Server Error

## Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main

### Docker

\`\`\`bash
# Build the image
docker build -t vectorize-ai-gateway .

# Run with docker-compose
docker-compose up -d
\`\`\`

### Manual Deployment

\`\`\`bash
# Build the application
npm run build

# Start the production server
npm start
\`\`\`

## Monitoring

### Health Check

\`\`\`bash
curl https://api.vectorize.in/api/health
\`\`\`

### System Status

\`\`\`bash
curl https://api.vectorize.in/api/status
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- 📖 [Documentation](https://vectorize.in/docs)
- 🎮 [API Playground](https://vectorize.in/playground)
- 📧 [Contact Support](mailto:contact@vectorize.in)
- 🐛 [Report Issues](https://github.com/your-username/vectorize-ai-gateway/issues)

## Roadmap

- [ ] Stripe payment integration
- [ ] WebSocket support for streaming
- [ ] More AI model providers
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features
- [ ] Custom model fine-tuning
\`\`\`

```typescriptreact file="app/api/keys/generate/route.ts"
[v0-no-op-code-block-prefix]import { type NextRequest, NextResponse } from "next/server"
import { randomBytes } from "crypto"
import { getUserByEmail, createUser } from "@/lib/supabase"
import redis from "@/lib/redis"
import { sendWelcomeEmail } from "@/lib/email"

function generateApiKey(): string {
  const prefix = "vectorize_"
  const randomPart = randomBytes(16).toString("hex")
  return prefix + randomPart
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

async function checkIPLimit(ip: string): Promise<boolean> {
  const key = `ip_limit:${ip}`
  const count = await redis.get(key)

  if (count && Number.parseInt(count as string) >= 1) {
    return false // IP has already generated an API key
  }

  return true
}

async function setIPLimit(ip: string): Promise<void> {
  const key = `ip_limit:${ip}`
  await redis.setex(key, 86400, "1") // 24 hours expiry
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // Get IP address
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || request.ip || "unknown"

    // Validate email
    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: "Valid email address is required" }, { status: 400 })
    }

    // Check if user already exists
    const existingUser = await getUserByEmail(email)

    if (existingUser) {
      return NextResponse.json({
        api_key: existingUser.api_key,
        plan: existingUser.plan,
        requests_limit: existingUser.requests_limit,
        created_at: existingUser.created_at,
        message: "Existing API key returned",
        documentation: "https://vectorize.in/docs",
      })
    }

    // Check IP limit for new users
    const canCreateKey = await checkIPLimit(ip)
    if (!canCreateKey) {
      return NextResponse.json(
        {
          error:
            "Only one API key can be generated per IP address per day. Please try again tomorrow or contact support if you need multiple keys.",
        },
        { status: 429 },
      )
    }

    // Generate new API key
    const apiKey = generateApiKey()

    // Create user in database
    const user = await createUser(email, apiKey)

    if (!user) {
      return NextResponse.json({ error: "Failed to create user account" }, { status: 500 })
    }

    // Send welcome email
    await sendWelcomeEmail(email, user.api_key)

    // Set IP limit
    await setIPLimit(ip)

    return NextResponse.json({
      api_key: user.api_key,
      plan: user.plan,
      requests_limit: user.requests_limit,
      created_at: user.created_at,
      message: "API key generated successfully",
      documentation: "https://vectorize.in/docs",
    })
  } catch (error) {
    console.error("Key generation error:", error)
    return NextResponse.json({ error: "Failed to generate API key" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Vectorize API Key Service",
    endpoint: "POST /api/keys/generate",
    required_fields: ["email"],
  })
}
