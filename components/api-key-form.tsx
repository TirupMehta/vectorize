"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Copy } from "lucide-react"
import Link from "next/link"

const INVITE_ONLY_MODE = true // Set this to false to re-enable public signups!

export default function ApiKeyForm() {
  const [email, setEmail] = useState("")
  const [apiKey, setApiKey] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copied, setCopied] = useState(false)
  const [showPopup, setShowPopup] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/keys/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          inviteOnly: INVITE_ONLY_MODE
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        if (data.isInviteOnly) {
          setShowPopup(true)
          return
        }
        throw new Error(data.error || "Failed to generate API key")
      }

      setApiKey(data.api_key)
      localStorage.setItem("vectorize_api_key", data.api_key)
    } catch (err: any) {
      setError(err.message || "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Get Your API Key</CardTitle>
        <CardDescription>Enter your email to receive a free API key</CardDescription>
      </CardHeader>
      <CardContent>
        {!apiKey ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <Button type="submit" className="w-full bg-black text-white" disabled={loading}>
              {loading ? "Generating..." : "Generate API Key"}
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-key">Your API Key</Label>
              <div className="flex">
                <Input id="api-key" value={apiKey} readOnly className="font-mono text-sm" />
                <Button type="button" variant="outline" size="icon" className="ml-2" onClick={copyToClipboard}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              {copied && <p className="text-sm text-green-600">Copied to clipboard!</p>}
            </div>
            <div className="text-sm">
              <p className="font-medium">Quick Start:</p>
              <pre className="mt-2 p-2 bg-gray-50 rounded-md overflow-x-auto text-xs">
                {`curl -X POST https://api.vectorize.in/v1/chat \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{"message": "Hello, how are you?"}'`}
              </pre>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <p className="text-xs text-gray-500">
          By generating an API key, you agree to our <Link href="/terms" className="underline hover:text-black">Terms of Service</Link> and <Link href="/privacy" className="underline hover:text-black">Privacy Policy</Link>.
        </p>
      </CardFooter>

      {/* Invite Only Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-8 relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
            </button>

            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6 mx-auto">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><circle cx="12" cy="12" r="4" /></svg>
            </div>

            <h3 className="text-2xl font-bold text-center mb-3 text-black">Personal Project</h3>
            <p className="text-center text-gray-600 mb-6 leading-relaxed">
              Thank you for your interest in Vectorize! This is currently a private personal project and automated public signups are temporarily closed.
            </p>
            <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 mb-6">
              <p className="text-sm text-center text-gray-700 font-medium">
                Want to use this service?
              </p>
              <p className="text-sm text-center text-gray-600 mt-1">
                Reach out and I'll provision an API key for you directly.
              </p>
              <a
                href="mailto:contact@vectorize.in"
                className="block text-center text-blue-600 font-semibold hover:underline mt-2"
              >
                contact@vectorize.in
              </a>
            </div>

            <Button
              onClick={() => setShowPopup(false)}
              className="w-full bg-black text-white"
            >
              Understood
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
