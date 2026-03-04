"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle, Copy, RefreshCw } from "lucide-react"

export default function ManageApiKey({ apiKey }: { apiKey: string }) {
  const [newApiKey, setNewApiKey] = useState(apiKey)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const handleRegenerateKey = async () => {
    setLoading(true)
    try {
      // Simulate API call to regenerate key
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setNewApiKey("vectorize_" + Math.random().toString(36).substring(2, 15))
      toast({
        title: "API Key Regenerated",
        description: "Your new API key has been generated.",
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to regenerate API key.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleCopyKey = () => {
    navigator.clipboard.writeText(newApiKey)
    setCopied(true)
    toast({
      title: "Copied!",
      description: "API key copied to clipboard.",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage API Key</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center space-x-2">
          <Input type="text" value={newApiKey} readOnly className="flex-1" />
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
      </CardContent>
    </Card>
  )
}
