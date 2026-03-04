"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import Navigation from "@/components/navigation"
import { CheckCircle, AlertCircle, Info } from "lucide-react"

interface CompanyProfile {
  company_name: string
  company_description: string
  industry: string
  website: string
  company_context: string
}

type Jsonish = Record<string, any> | null

async function parseResponseSafe(res: Response): Promise<{ ok: boolean; data: Jsonish; text?: string }> {
  const ct = res.headers.get("content-type") || ""
  if (ct.toLowerCase().includes("application/json")) {
    try {
      const data = await res.json()
      return { ok: res.ok, data }
    } catch {
      const fallback = await res.text().catch(() => "")
      return {
        ok: res.ok,
        data: null,
        text: fallback || "Failed to parse JSON response.",
      }
    }
  }
  const text = await res.text().catch(() => "")
  return { ok: res.ok, data: null, text }
}

export default function PlaygroundPage() {
  const [stats, setStats] = useState<{
    tokens_used: number
    response_time: number
    cached: boolean
    remaining_requests: number
    conversation_id?: string
  } | null>(null)
  const [apiKey, setApiKey] = useState("")
  const [message, setMessage] = useState("")
  const [response, setResponse] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [activeTab, setActiveTab] = useState("chat")
  const [conversationId, setConversationId] = useState("")
  const [includeHistory, setIncludeHistory] = useState(true)

  // Company profile state
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>({
    company_name: "",
    company_description: "",
    industry: "",
    website: "",
    company_context: "",
  })

  // UI state
  const [profileLoaded, setProfileLoaded] = useState(false)
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileSaved, setProfileSaved] = useState(false)
  const [profileError, setProfileError] = useState("")
  const [apiKeyValid, setApiKeyValid] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    const savedApiKey = localStorage.getItem("vectorize_api_key")
    if (savedApiKey) {
      setApiKey(savedApiKey)
      loadCompanyProfile(savedApiKey)
    }
  }, [])

  const loadCompanyProfile = async (key: string) => {
    if (!key || (!key.startsWith("vectorize_") && !key.startsWith("begins_"))) {
      setApiKeyValid(false)
      setProfileLoaded(false)
      return
    }

    try {
      setLoading(true)
      setProfileError("")

      const res = await fetch("/api/v1/company", {
        headers: {
          Authorization: `Bearer ${key}`,
        },
      })

      const parsed = await parseResponseSafe(res)

      if (!parsed.ok) {
        setApiKeyValid(false)
        const details =
          parsed.data?.error ||
          parsed.text ||
          `Request failed with status ${res.status}${res.statusText ? ` ${res.statusText}` : ""}`
        setProfileError(details)
        return
      }

      setApiKeyValid(true)

      const data = parsed.data as any
      if (data?.profile) {
        setCompanyProfile({
          company_name: data.profile.company_name || "",
          company_description: data.profile.company_description || "",
          industry: data.profile.industry || "",
          website: data.profile.website || "",
          company_context: data.company_context || "",
        })
        setProfileLoaded(true)
      } else {
        setCompanyProfile({
          company_name: "",
          company_description: "",
          industry: "",
          website: "",
          company_context: "",
        })
        setProfileLoaded(false)
      }
    } catch (err: any) {
      console.error("Failed to fetch company profile:", err)
      setApiKeyValid(false)
      setProfileError(err?.message || "Failed to load profile")
    } finally {
      setLoading(false)
    }
  }

  const handleApiKeyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newApiKey = e.target.value
    setApiKey(newApiKey)

    if (newApiKey) {
      localStorage.setItem("vectorize_api_key", newApiKey)
    }

    if ((newApiKey.startsWith("vectorize_") || newApiKey.startsWith("begins_")) && newApiKey.length > 10) {
      loadCompanyProfile(newApiKey)
    } else {
      setApiKeyValid(false)
      setProfileLoaded(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setResponse("")
    setStats(null)

    const startTime = Date.now()

    try {
      const res = await fetch("/api/v1/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          message,
          conversation_id: conversationId || undefined,
          include_history: includeHistory,
        }),
      })

      const parsed = await parseResponseSafe(res)
      const responseTime = Date.now() - startTime

      if (!parsed.ok) {
        const details =
          (parsed.data as any)?.error ||
          parsed.text ||
          `Request failed with status ${res.status}${res.statusText ? ` ${res.statusText}` : ""}`
        throw new Error(details)
      }

      const data = parsed.data as any

      setResponse(data.response || "")
      setStats({
        tokens_used: data.tokens_used ?? 0,
        response_time: responseTime,
        cached: data.cached || false,
        remaining_requests: data.remaining_requests ?? 0,
        conversation_id: data.conversation_id,
      })

      if (data.conversation_id) {
        setConversationId(data.conversation_id)
      }
    } catch (err: any) {
      setError(err?.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const handleCompanyProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setProfileSaving(true)
    setProfileError("")
    setProfileSaved(false)

    try {
      const res = await fetch("/api/v1/company", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(companyProfile),
      })

      const parsed = await parseResponseSafe(res)

      if (!parsed.ok) {
        const details =
          (parsed.data as any)?.error ||
          parsed.text ||
          `Request failed with status ${res.status}${res.statusText ? ` ${res.statusText}` : ""}`
        throw new Error(details)
      }

      setProfileSaved(true)
      setProfileLoaded(true)
      setTimeout(() => setProfileSaved(false), 3000)
    } catch (err: any) {
      setProfileError(err?.message || "An error occurred")
    } finally {
      setProfileSaving(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setCompanyProfile((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const startNewConversation = () => {
    setConversationId("")
    setResponse("")
    setStats(null)
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">API Playground</h1>
        <p className="text-lg mb-8">Test the Vectorize AI API directly in your browser.</p>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              API Key
              {apiKeyValid && (
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  Valid
                </Badge>
              )}
              {apiKey && !apiKeyValid && (
                <Badge variant="secondary" className="bg-red-100 text-red-800">
                  Invalid
                </Badge>
              )}
            </CardTitle>
            <CardDescription>
              Enter your API key to access all features. Your profile will load automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2">
              <Input placeholder="vectorize_..." value={apiKey} onChange={handleApiKeyChange} className="flex-1" />
              <Button variant="outline" onClick={() => loadCompanyProfile(apiKey)} disabled={!apiKey || loading}>
                {loading ? "Loading..." : "Reload Profile"}
              </Button>
            </div>

            {profileError && (
              <Alert className="mt-4 border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <AlertDescription className="text-red-800 whitespace-pre-wrap">{profileError}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Tabs defaultValue="chat" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chat">Chat</TabsTrigger>
            <TabsTrigger value="company" disabled={!apiKeyValid}>
              Company Profile
              {profileLoaded && (
                <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-800">
                  Configured
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="mt-6">
            {!apiKeyValid && (
              <Alert className="mb-6">
                <Info className="h-4 w-4" />
                <AlertDescription>Please enter a valid API key above to start chatting.</AlertDescription>
              </Alert>
            )}

            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Request</CardTitle>
                  <CardDescription>Enter your message</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-medium">
                        Message
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Enter your message here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={6}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label htmlFor="conversation-id" className="text-sm font-medium">
                          Conversation ID
                        </label>
                        <Button type="button" variant="ghost" size="sm" onClick={startNewConversation}>
                          New Conversation
                        </Button>
                      </div>
                      <Input
                        id="conversation-id"
                        placeholder="Leave empty for a new conversation"
                        value={conversationId}
                        onChange={(e) => setConversationId(e.target.value)}
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="include-history"
                        checked={includeHistory}
                        onChange={(e) => setIncludeHistory(e.target.checked)}
                        className="rounded border-gray-300"
                      />
                      <label htmlFor="include-history" className="text-sm">
                        Include conversation history
                      </label>
                    </div>

                    <Button type="submit" className="w-full bg-black text-white" disabled={loading || !apiKeyValid}>
                      {loading ? "Sending..." : "Send Request"}
                    </Button>
                    {error && (
                      <Alert className="mt-2 border-red-200 bg-red-50">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <AlertDescription className="text-red-800 whitespace-pre-wrap">{error}</AlertDescription>
                      </Alert>
                    )}
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Response</CardTitle>
                  <CardDescription>AI-generated response will appear here</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="min-h-[200px] max-h-[400px] overflow-y-auto bg-gray-50 p-4 rounded-md">
                    {loading ? (
                      <div className="flex items-center justify-center h-full">
                        <div className="animate-pulse">Loading...</div>
                      </div>
                    ) : response ? (
                      <div className="whitespace-pre-wrap">{response}</div>
                    ) : (
                      <div className="text-gray-400 text-center h-full flex items-center justify-center">
                        Response will appear here
                      </div>
                    )}
                  </div>
                </CardContent>
                {stats && (
                  <CardFooter className="flex flex-col items-start">
                    <div className="text-sm text-gray-600 space-y-1 w-full">
                      <div className="flex justify-between">
                        <span>Tokens used:</span>
                        <span>{stats.tokens_used}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Response time:</span>
                        <span>{stats.response_time}ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cached:</span>
                        <span>{stats.cached ? "Yes" : "No"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Remaining requests:</span>
                        <span>{stats.remaining_requests}</span>
                      </div>
                      {stats.conversation_id && (
                        <div className="flex justify-between">
                          <span>Conversation ID:</span>
                          <span className="font-mono text-xs">{stats.conversation_id}</span>
                        </div>
                      )}
                    </div>
                  </CardFooter>
                )}
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="company" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Company Profile
                  {profileLoaded && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Saved
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  Add information about your company to get more personalized AI responses. This information will be
                  automatically included in all your API requests.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {profileSaved && (
                  <Alert className="mb-4 border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Company profile saved successfully! The AI will now use this information in your conversations.
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleCompanyProfileSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="company_name" className="text-sm font-medium">
                      Company Name*
                    </label>
                    <Input
                      id="company_name"
                      name="company_name"
                      placeholder="Acme Inc"
                      value={companyProfile.company_name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company_description" className="text-sm font-medium">
                      Company Description
                    </label>
                    <Textarea
                      id="company_description"
                      name="company_description"
                      placeholder="Brief description of your company..."
                      value={companyProfile.company_description}
                      onChange={handleInputChange}
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="industry" className="text-sm font-medium">
                        Industry
                      </label>
                      <Input
                        id="industry"
                        name="industry"
                        placeholder="Technology, Healthcare, etc."
                        value={companyProfile.industry}
                        onChange={handleInputChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="website" className="text-sm font-medium">
                        Website
                      </label>
                      <Input
                        id="website"
                        name="website"
                        placeholder="https://example.com"
                        value={companyProfile.website}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="company_context" className="text-sm font-medium">
                      Company Context
                    </label>
                    <Textarea
                      id="company_context"
                      name="company_context"
                      placeholder="Detailed information about your company that the AI should know..."
                      value={companyProfile.company_context}
                      onChange={handleInputChange}
                      rows={6}
                    />
                    <p className="text-xs text-gray-500">
                      This information will be used by the AI to provide more relevant responses. Include details about
                      your products, services, target audience, company values, etc.
                    </p>
                  </div>

                  <Button type="submit" className="w-full bg-black text-white" disabled={profileSaving || !apiKeyValid}>
                    {profileSaving ? "Saving..." : profileLoaded ? "Update Company Profile" : "Save Company Profile"}
                  </Button>

                  {profileError && (
                    <Alert className="border-red-200 bg-red-50 mt-2">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-800 whitespace-pre-wrap">{profileError}</AlertDescription>
                    </Alert>
                  )}
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Code Example</h2>
          <Card>
            <CardContent className="pt-6">
              <pre className="text-sm overflow-x-auto bg-gray-50 p-4 rounded-md">
                {`// JavaScript Example
const response = await fetch('https://api.vectorize.in/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ${apiKey || "YOUR_API_KEY"}',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: "${message || "Your message here"}",
    conversation_id: "${conversationId || "optional-conversation-id"}",
    include_history: ${includeHistory}
  })
});

const data = await response.json();
console.log(data.response);`}
              </pre>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
