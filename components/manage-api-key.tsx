"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle, Copy, RefreshCw } from "lucide-react"

export default function ManageApiKey({ apiKey }: { apiKey: string }) {
  const [currentApiKey, setCurrentApiKey] = useState(apiKey)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleRegenerateKey = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/keys/regenerate", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${currentApiKey}`,
        },
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(data?.error || "Failed to regenerate API key")
      }

      const data = await response.json()
      setCurrentApiKey(data.api_key)
      toast({
        title: "API Key Regenerated",
        description: "Your new API key has been saved. Keep it safe!",
      })
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error?.message || "Failed to regenerate API key.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleCopyKey = () => {
    navigator.clipboard.writeText(currentApiKey)
    setCopied(true)
    toast({
      title: "Copied!",
      description: "API key copied to clipboard.",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Input type="text" value={currentApiKey} readOnly className="flex-1" />
        <Button variant="secondary" size="sm" onClick={handleCopyKey} disabled={copied}>
          {copied ? <CheckCircle className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <Button onClick={handleRegenerateKey} disabled={loading} className="w-full">
        {loading ? (
          <>
            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
            Regenerating...
          </>
        ) : (
          <>
            <RefreshCw className="mr-2 h-4 w-4" />
            Regenerate Key
          </>
        )}
      </Button>
    </div>
  )
}
