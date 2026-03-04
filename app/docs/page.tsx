"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Navigation from "@/components/navigation"

const codeExamples = {
  chat: {
    curl: `curl -X POST https://api.vectorize.in/v1/chat \\
  -H "Authorization: Bearer vectorize_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "Explain quantum computing in simple terms",
    "max_tokens": 1000
  }'`,

    javascript: `// Using fetch (Browser or Node.js 18+)
const response = await fetch('https://api.vectorize.in/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer vectorize_your_api_key_here',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'Explain quantum computing in simple terms',
    max_tokens: 1000
  })
});

const data = await response.json();
console.log(data.response);`,

    python: `import requests

url = "https://api.vectorize.in/v1/chat"
headers = {
  "Authorization": "Bearer vectorize_your_api_key_here",
  "Content-Type": "application/json"
}
data = {
  "message": "Explain quantum computing in simple terms",
  "max_tokens": 1000
}

response = requests.post(url, headers=headers, json=data)
result = response.json()
print(result["response"])`,

    php: `<?php
$url = 'https://api.vectorize.in/v1/chat';
$data = array(
  'message' => 'Explain quantum computing in simple terms',
  'max_tokens' => 1000
);

$options = array(
  'http' => array(
    'header'  => "Content-type: application/json\r\nAuthorization: Bearer vectorize_your_api_key_here\r\n",
    'method'  => 'POST',
    'content' => json_encode($data)
  )
);

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);
$response = json_decode($result, true);

echo $response['response'];
?>`,

    ruby: `require 'net/http'
require 'uri'
require 'json'

uri = URI.parse('https://api.vectorize.in/v1/chat')
header = {
  'Content-Type' => 'application/json',
  'Authorization' => 'Bearer vectorize_your_api_key_here'
}
data = {
  message: 'Explain quantum computing in simple terms',
  max_tokens: 1000
}

http = Net::HTTP.new(uri.host, uri.port)
http.use_ssl = true
request = Net::HTTP::Post.new(uri.request_uri, header)
request.body = data.to_json

response = http.request(request)
result = JSON.parse(response.body)

puts result['response']`,

    go: `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
)

func main() {
	url := "https://api.vectorize.in/v1/chat"
	
	requestBody, _ := json.Marshal(map[string]interface{}{
		"message":    "Explain quantum computing in simple terms",
		"max_tokens": 1000,
	})
	
	req, _ := http.NewRequest("POST", url, bytes.NewBuffer(requestBody))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer vectorize_your_api_key_here")
	
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	
	body, _ := ioutil.ReadAll(resp.Body)
	
	var result map[string]interface{}
	json.Unmarshal(body, &result)
	
	fmt.Println(result["response"])
}`,
  },
  company: {
    curl: `curl -X POST https://api.vectorize.in/v1/company \\
  -H "Authorization: Bearer vectorize_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "company_name": "Acme Inc",
    "company_description": "We provide innovative solutions for businesses.",
    "industry": "Technology",
    "website": "https://acme.com",
    "company_context": "Acme Inc is a technology company founded in 2010 that specializes in cloud software..."
  }'`,

    javascript: `// Using fetch (Browser or Node.js 18+)
const response = await fetch('https://api.vectorize.in/v1/company', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer vectorize_your_api_key_here',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    company_name: 'Acme Inc',
    company_description: 'We provide innovative solutions for businesses.',
    industry: 'Technology',
    website: 'https://acme.com',
    company_context: 'Acme Inc is a technology company founded in 2010 that specializes in cloud software...'
  })
});

const data = await response.json();
console.log(data);`,

    python: `import requests

url = "https://api.vectorize.in/v1/company"
headers = {
  "Authorization": "Bearer vectorize_your_api_key_here",
  "Content-Type": "application/json"
}
data = {
  "company_name": "Acme Inc",
  "company_description": "We provide innovative solutions for businesses.",
  "industry": "Technology",
  "website": "https://acme.com",
  "company_context": "Acme Inc is a technology company founded in 2010 that specializes in cloud software..."
}

response = requests.post(url, headers=headers, json=data)
result = response.json()
print(result)`,

    php: `<?php
$url = 'https://api.vectorize.in/v1/company';
$data = array(
  'company_name' => 'Acme Inc',
  'company_description' => 'We provide innovative solutions for businesses.',
  'industry' => 'Technology',
  'website' => 'https://acme.com',
  'company_context' => 'Acme Inc is a technology company founded in 2010 that specializes in cloud software...'
);

$options = array(
  'http' => array(
    'header'  => "Content-type: application/json\r\nAuthorization: Bearer vectorize_your_api_key_here\r\n",
    'method'  => 'POST',
    'content' => json_encode($data)
  )
);

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);
$response = json_decode($result, true);

print_r($response);
?>`,

    ruby: `require 'net/http'
require 'uri'
require 'json'

uri = URI.parse('https://api.vectorize.in/v1/company')
header = {
  'Content-Type' => 'application/json',
  'Authorization' => 'Bearer vectorize_your_api_key_here'
}
data = {
  company_name: 'Acme Inc',
  company_description: 'We provide innovative solutions for businesses.',
  industry: 'Technology',
  website: 'https://acme.com',
  company_context: 'Acme Inc is a technology company founded in 2010 that specializes in cloud software...'
}

http = Net::HTTP.new(uri.host, uri.port)
http.use_ssl = true
request = Net::HTTP::Post.new(uri.request_uri, header)
request.body = data.to_json

response = http.request(request)
result = JSON.parse(response.body)

puts result`,

    go: `package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
)

func main() {
	url := "https://api.vectorize.in/v1/company"
	
	requestBody, _ := json.Marshal(map[string]interface{}{
		"company_name": "Acme Inc",
		"company_description": "We provide innovative solutions for businesses.",
		"industry": "Technology",
		"website": "https://acme.com",
		"company_context": "Acme Inc is a technology company founded in 2010 that specializes in cloud software...",
	})
	
	req, _ := http.NewRequest("POST", url, bytes.NewBuffer(requestBody))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer vectorize_your_api_key_here")
	
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	
	body, _ := ioutil.ReadAll(resp.Body)
	
	var result map[string]interface{}
	json.Unmarshal(body, &result)
	
	fmt.Println(result)
}`,
  },
  conversations: {
    curl: `curl -X GET https://api.vectorize.in/v1/conversations?conversation_id=your-conversation-id \\
  -H "Authorization: Bearer vectorize_your_api_key_here"`,

    javascript: `// Using fetch (Browser or Node.js 18+)
const response = await fetch('https://api.vectorize.in/v1/conversations?conversation_id=your-conversation-id', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer vectorize_your_api_key_here'
  }
});

const data = await response.json();
console.log(data);`,

    python: `import requests

url = "https://api.vectorize.in/v1/conversations"
headers = {
  "Authorization": "Bearer vectorize_your_api_key_here"
}
params = {
  "conversation_id": "your-conversation-id"
}

response = requests.get(url, headers=headers, params=params)
result = response.json()
print(result)`,

    php: `<?php
$url = 'https://api.vectorize.in/v1/conversations?conversation_id=your-conversation-id';

$options = array(
  'http' => array(
    'header'  => "Authorization: Bearer vectorize_your_api_key_here\r\n",
    'method'  => 'GET'
  )
);

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);
$response = json_decode($result, true);

print_r($response);
?>`,

    ruby: `require 'net/http'
require 'uri'
require 'json'

uri = URI.parse('https://api.vectorize.in/v1/conversations')
uri.query = URI.encode_www_form({
  conversation_id: 'your-conversation-id'
})

header = {
  'Authorization' => 'Bearer vectorize_your_api_key_here'
}

http = Net::HTTP.new(uri.host, uri.port)
http.use_ssl = true
request = Net::HTTP::Get.new(uri.request_uri, header)

response = http.request(request)
result = JSON.parse(response.body)

puts result`,

    go: `package main

import (
	"encoding/json"
	"fmt"
	"io/ioutil"
	"net/http"
)

func main() {
	url := "https://api.vectorize.in/v1/conversations?conversation_id=your-conversation-id"
	
	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("Authorization", "Bearer vectorize_your_api_key_here")
	
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	
	body, _ := ioutil.ReadAll(resp.Body)
	
	var result map[string]interface{}
	json.Unmarshal(body, &result)
	
	fmt.Println(result)
}`,
  },
}

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState("getting-started")
  const [activeLanguage, setActiveLanguage] = useState("curl")
  const [activeEndpoint, setActiveEndpoint] = useState("chat")

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="w-full md:w-64 shrink-0">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="font-bold mb-3 text-lg">Documentation</h3>
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveTab("getting-started")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "getting-started" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Getting Started
                  </button>
                  <button
                    onClick={() => setActiveTab("authentication")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "authentication" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Authentication
                  </button>
                  <button
                    onClick={() => setActiveTab("rate-limits")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "rate-limits" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Rate Limits
                  </button>
                </nav>
              </div>

              <div>
                <h3 className="font-bold mb-3 text-lg">API Reference</h3>
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveTab("chat-api")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "chat-api" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Chat API
                  </button>
                  <button
                    onClick={() => setActiveTab("company-api")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "company-api" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Company API
                  </button>
                  <button
                    onClick={() => setActiveTab("conversations-api")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "conversations-api" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Conversations API
                  </button>
                </nav>
              </div>

              <div>
                <h3 className="font-bold mb-3 text-lg">Guides</h3>
                <nav className="space-y-1">
                  <button
                    onClick={() => setActiveTab("code-examples")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "code-examples" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Code Examples
                  </button>
                  <button
                    onClick={() => setActiveTab("use-cases")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "use-cases" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Use Cases
                  </button>
                  <button
                    onClick={() => setActiveTab("best-practices")}
                    className={`w-full text-left px-3 py-2 rounded-md text-sm ${
                      activeTab === "best-practices" ? "bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Best Practices
                  </button>
                </nav>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {activeTab === "getting-started" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl font-bold mb-4">Vectorize AI API Documentation</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Welcome to the Vectorize AI API documentation. This guide will help you integrate powerful AI
                    capabilities into your applications with just a few lines of code.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Start</CardTitle>
                    <CardDescription>Get up and running with the Vectorize AI API in minutes</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ol className="list-decimal list-inside space-y-4">
                      <li className="pl-2">
                        <span className="font-medium">Sign up for an API key</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Create an account and get your API key from the dashboard.
                        </p>
                      </li>
                      <li className="pl-2">
                        <span className="font-medium">Set up your company profile</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Add information about your company to get more relevant AI responses.
                        </p>
                      </li>
                      <li className="pl-2">
                        <span className="font-medium">Make your first API call</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Send a request to the chat endpoint to get an AI-generated response.
                        </p>
                      </li>
                    </ol>

                    <div className="bg-gray-50 p-4 rounded-md mt-4">
                      <p className="font-medium mb-2">Example Request</p>
                      <pre className="text-sm overflow-x-auto">
                        {`curl -X POST https://api.vectorize.in/v1/chat \\
  -H "Authorization: Bearer vectorize_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "message": "Hello, can you help me with customer retention strategies?"
  }'`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Base URL</CardTitle>
                    <CardDescription>All API requests are made to this base URL</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <code className="text-sm font-mono">https://api.vectorize.in</code>
                    </div>
                    <p className="text-gray-600 mt-4">
                      All endpoints are relative to this base URL. For example, the chat endpoint is available at{" "}
                      <code className="text-sm font-mono">https://api.vectorize.in/v1/chat</code>.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Available Endpoints</CardTitle>
                    <CardDescription>Overview of the main API endpoints</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <Badge className="mt-1 mr-3">POST</Badge>
                        <div>
                          <p className="font-medium">/v1/chat</p>
                          <p className="text-gray-600 text-sm">Send a message to the AI and get a response</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Badge className="mt-1 mr-3" variant="outline">
                          GET
                        </Badge>
                        <div>
                          <p className="font-medium">/v1/company</p>
                          <p className="text-gray-600 text-sm">Get your company profile</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Badge className="mt-1 mr-3">POST</Badge>
                        <div>
                          <p className="font-medium">/v1/company</p>
                          <p className="text-gray-600 text-sm">Create or update your company profile</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Badge className="mt-1 mr-3" variant="outline">
                          GET
                        </Badge>
                        <div>
                          <p className="font-medium">/v1/conversations</p>
                          <p className="text-gray-600 text-sm">List or retrieve conversation history</p>
                        </div>
                      </div>
                      <div className="flex items-start">
                        <Badge className="mt-1 mr-3" variant="destructive">
                          DELETE
                        </Badge>
                        <div>
                          <p className="font-medium">/v1/conversations</p>
                          <p className="text-gray-600 text-sm">Delete a conversation</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "authentication" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Authentication</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Learn how to authenticate your requests to the Vectorize AI API.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>API Keys</CardTitle>
                    <CardDescription>How to use your API key for authentication</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      All API requests require authentication using your Vectorize API key. You can find your API key in
                      your dashboard.
                    </p>
                    <p>
                      API keys should be included in the <code className="text-sm font-mono">Authorization</code> header
                      of all requests using the Bearer token format:
                    </p>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <code className="text-sm font-mono">Authorization: Bearer vectorize_your_api_key_here</code>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>API Key Security</CardTitle>
                    <CardDescription>Best practices for keeping your API key secure</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>To keep your API key secure, follow these best practices:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Never expose your API key in client-side code</li>
                      <li>Store your API key in environment variables</li>
                      <li>Restrict API key usage to specific domains if possible</li>
                      <li>Rotate your API key periodically</li>
                      <li>Use different API keys for development and production</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Example Authentication</CardTitle>
                    <CardDescription>How to include authentication in your requests</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <pre className="text-sm overflow-x-auto">
                        {`// JavaScript example
const response = await fetch('https://api.vectorize.in/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer vectorize_your_api_key_here',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    message: 'Hello, AI!'
  })
});`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "rate-limits" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Rate Limits</h1>
                  <p className="text-lg text-gray-600 mb-6">Understanding the rate limits for the Vectorize AI API.</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Rate Limit Overview</CardTitle>
                    <CardDescription>How rate limits work for different plans</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Rate limits vary based on your subscription plan. When you exceed your rate limit, the API will
                      return a <code className="text-sm font-mono">429 Too Many Requests</code> response.
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="border px-4 py-2 text-left">Plan</th>
                            <th className="border px-4 py-2 text-left">Rate Limit</th>
                            <th className="border px-4 py-2 text-left">Reset Period</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border px-4 py-2">Free</td>
                            <td className="border px-4 py-2">100 requests</td>
                            <td className="border px-4 py-2">Daily (24 hours)</td>
                          </tr>
                          <tr>
                            <td className="border px-4 py-2">Pro</td>
                            <td className="border px-4 py-2">2,000 requests</td>
                            <td className="border px-4 py-2">Weekly (7 days)</td>
                          </tr>
                          <tr>
                            <td className="border px-4 py-2">Unlimited</td>
                            <td className="border px-4 py-2">6,000 requests</td>
                            <td className="border px-4 py-2">Hourly</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Monitoring Usage</CardTitle>
                    <CardDescription>How to track your API usage</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>You can monitor your API usage in the following ways:</p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        Check the <code className="text-sm font-mono">remaining_requests</code> field in API responses
                      </li>
                      <li>View your usage statistics in the dashboard</li>
                      <li>
                        Monitor the <code className="text-sm font-mono">X-RateLimit-Remaining</code> header in API
                        responses
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Rate Limit Headers</CardTitle>
                    <CardDescription>Understanding rate limit headers in API responses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p>All API responses include the following headers:</p>
                    <div className="overflow-x-auto mt-4">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="bg-gray-50">
                            <th className="border px-4 py-2 text-left">Header</th>
                            <th className="border px-4 py-2 text-left">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border px-4 py-2">
                              <code className="text-sm font-mono">X-RateLimit-Limit</code>
                            </td>
                            <td className="border px-4 py-2">
                              The maximum number of requests allowed in the current period
                            </td>
                          </tr>
                          <tr>
                            <td className="border px-4 py-2">
                              <code className="text-sm font-mono">X-RateLimit-Remaining</code>
                            </td>
                            <td className="border px-4 py-2">The number of requests remaining in the current period</td>
                          </tr>
                          <tr>
                            <td className="border px-4 py-2">
                              <code className="text-sm font-mono">X-RateLimit-Reset</code>
                            </td>
                            <td className="border px-4 py-2">
                              The time at which the current rate limit window resets (Unix timestamp)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "chat-api" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Chat API</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Send messages to the AI and receive intelligent responses.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Chat Endpoint</CardTitle>
                    <CardDescription>Send messages to the AI and receive responses</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Badge>POST</Badge>
                      <code className="text-sm font-mono">/v1/chat</code>
                    </div>

                    <p className="mt-4">
                      The chat endpoint allows you to send a message to the AI and receive a response. You can
                      optionally include a conversation ID to continue a previous conversation.
                    </p>

                    <div>
                      <p className="font-semibold mt-4">Request Body</p>
                      <div className="bg-gray-50 p-4 rounded-md mt-2">
                        <pre className="text-sm overflow-x-auto">
                          {`{
  "message": "Your message here",
  "max_tokens": 1000,         // Optional, default: 1000
  "temperature": 0.7,         // Optional, default: 0.7
  "conversation_id": "uuid",  // Optional, for continuing conversations
  "include_history": true     // Optional, default: true
}`}
                        </pre>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold mt-4">Response</p>
                      <div className="bg-gray-50 p-4 rounded-md mt-2">
                        <pre className="text-sm overflow-x-auto">
                          {`{
  "response": "AI-generated response text",
  "tokens_used": 123,
  "model": "BeginAI-Advanced",
  "timestamp": "2023-06-04T12:34:56Z",
  "user_plan": "free",
  "cached": false,
  "remaining_requests": 99,
  "conversation_id": "uuid"
}`}
                        </pre>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="font-semibold mb-2">Request Parameters</p>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border px-4 py-2 text-left">Parameter</th>
                              <th className="border px-4 py-2 text-left">Type</th>
                              <th className="border px-4 py-2 text-left">Required</th>
                              <th className="border px-4 py-2 text-left">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">message</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">Yes</td>
                              <td className="border px-4 py-2">The message to send to the AI</td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">max_tokens</code>
                              </td>
                              <td className="border px-4 py-2">number</td>
                              <td className="border px-4 py-2">No</td>
                              <td className="border px-4 py-2">
                                Maximum number of tokens in the response (default: 1000)
                              </td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">temperature</code>
                              </td>
                              <td className="border px-4 py-2">number</td>
                              <td className="border px-4 py-2">No</td>
                              <td className="border px-4 py-2">
                                Controls randomness in the response (0-1, default: 0.7)
                              </td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">conversation_id</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">No</td>
                              <td className="border px-4 py-2">ID of a previous conversation to continue</td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">include_history</code>
                              </td>
                              <td className="border px-4 py-2">boolean</td>
                              <td className="border px-4 py-2">No</td>
                              <td className="border px-4 py-2">
                                Whether to include conversation history (default: true)
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Code Examples</CardTitle>
                    <CardDescription>How to use the chat endpoint in different languages</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex space-x-2 mb-4">
                        {["curl", "javascript", "python", "php", "ruby", "go"].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setActiveLanguage(lang)}
                            className={`px-3 py-1 text-sm rounded ${
                              activeLanguage === lang
                                ? "bg-black text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {lang === "javascript" ? "JavaScript" : lang.charAt(0).toUpperCase() + lang.slice(1)}
                          </button>
                        ))}
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md">
                        <pre className="text-sm overflow-x-auto whitespace-pre-wrap">
                          {codeExamples.chat[activeLanguage as keyof typeof codeExamples.chat]}
                        </pre>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "company-api" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Company API</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Manage your company profile to get more relevant AI responses.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Company Profile Endpoints</CardTitle>
                    <CardDescription>Create, retrieve, and update your company profile</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline">GET</Badge>
                        <code className="text-sm font-mono">/v1/company</code>
                      </div>
                      <p className="text-gray-600">Retrieve your company profile and context.</p>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge>POST</Badge>
                        <code className="text-sm font-mono">/v1/company</code>
                      </div>
                      <p className="text-gray-600">Create or update your company profile and context.</p>
                    </div>

                    <div>
                      <p className="font-semibold mt-4">Request Body (POST)</p>
                      <div className="bg-gray-50 p-4 rounded-md mt-2">
                        <pre className="text-sm overflow-x-auto">
                          {`{
  "company_name": "Acme Inc",
  "company_description": "We provide innovative solutions for...",
  "industry": "Technology",
  "website": "https://acme.com",
  "company_context": "Acme Inc is a technology company founded in 2010 that specializes in cloud software..."
}`}
                        </pre>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold mt-4">Response</p>
                      <div className="bg-gray-50 p-4 rounded-md mt-2">
                        <pre className="text-sm overflow-x-auto">
                          {`{
  "profile": {
    "id": "uuid",
    "user_id": "uuid",
    "company_name": "Acme Inc",
    "company_description": "We provide innovative solutions for...",
    "industry": "Technology",
    "website": "https://acme.com",
    "created_at": "2023-06-04T12:34:56Z",
    "updated_at": "2023-06-04T12:34:56Z"
  },
  "company_context": "Acme Inc is a technology company founded in 2010...",
  "message": "Company profile updated"
}`}
                        </pre>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="font-semibold mb-2">Request Parameters</p>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="border px-4 py-2 text-left">Parameter</th>
                              <th className="border px-4 py-2 text-left">Type</th>
                              <th className="border px-4 py-2 text-left">Required</th>
                              <th className="border px-4 py-2 text-left">Description</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">company_name</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">Yes</td>
                              <td className="border px-4 py-2">Name of your company</td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">company_description</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">Yes</td>
                              <td className="border px-4 py-2">Short description of your company</td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">industry</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">Yes</td>
                              <td className="border px-4 py-2">Industry your company operates in</td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">website</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">No</td>
                              <td className="border px-4 py-2">Your company's website URL</td>
                            </tr>
                            <tr>
                              <td className="border px-4 py-2">
                                <code className="text-sm font-mono">company_context</code>
                              </td>
                              <td className="border px-4 py-2">string</td>
                              <td className="border px-4 py-2">Yes</td>
                              <td className="border px-4 py-2">
                                Detailed information about your company for AI context
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Code Examples</CardTitle>
                    <CardDescription>How to use the company API in different languages</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex space-x-2 mb-4">
                        {["curl", "javascript", "python", "php", "ruby", "go"].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setActiveLanguage(lang)}
                            className={`px-3 py-1 text-sm rounded ${
                              activeLanguage === lang
                                ? "bg-black text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {lang === "javascript" ? "JavaScript" : lang.charAt(0).toUpperCase() + lang.slice(1)}
                          </button>
                        ))}
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md">
                        <pre className="text-sm overflow-x-auto whitespace-pre-wrap">
                          {codeExamples.company[activeLanguage as keyof typeof codeExamples.company]}
                        </pre>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Company Context Tips</CardTitle>
                    <CardDescription>How to write effective company context</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      The company context is used by the AI to provide more relevant responses. Here are some tips for
                      writing effective company context:
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Include your company's mission and values</li>
                      <li>Describe your products or services in detail</li>
                      <li>Mention your target audience or customer base</li>
                      <li>Include any unique selling points or competitive advantages</li>
                      <li>Add information about your company's history and founding</li>
                      <li>Describe your company culture and team structure</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "conversations-api" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Conversations API</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Manage conversation history and context for more coherent AI interactions.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Conversations Endpoints</CardTitle>
                    <CardDescription>List, retrieve, and delete conversations</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline">GET</Badge>
                        <code className="text-sm font-mono">/v1/conversations</code>
                      </div>
                      <p className="text-gray-600">List all your conversations.</p>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="outline">GET</Badge>
                        <code className="text-sm font-mono">/v1/conversations?conversation_id=uuid</code>
                      </div>
                      <p className="text-gray-600">Retrieve messages from a specific conversation.</p>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge variant="destructive">DELETE</Badge>
                        <code className="text-sm font-mono">/v1/conversations?conversation_id=uuid</code>
                      </div>
                      <p className="text-gray-600">Delete a specific conversation.</p>
                    </div>

                    <div>
                      <p className="font-semibold mt-4">Response (List Conversations)</p>
                      <div className="bg-gray-50 p-4 rounded-md mt-2">
                        <pre className="text-sm overflow-x-auto">
                          {`{
  "conversations": [
    {
      "id": "conversation-id-1",
      "created_at": "2023-06-04T12:34:56Z",
      "message_count": 6
    },
    {
      "id": "conversation-id-2",
      "created_at": "2023-06-03T10:22:33Z",
      "message_count": 4
    },
    {
      "id": "conversation-id-3",
      "created_at": "2023-06-01T08:11:22Z",
      "message_count": 10
    }
  ]
}`}
                        </pre>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold mt-4">Response (Get Conversation)</p>
                      <div className="bg-gray-50 p-4 rounded-md mt-2">
                        <pre className="text-sm overflow-x-auto">
                          {`{
  "conversation_id": "uuid",
  "messages": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "conversation_id": "uuid",
      "message": "Hello, can you help me with...",
      "role": "user",
      "created_at": "2023-06-04T12:34:56Z"
    },
    {
      "id": "uuid",
      "user_id": "uuid",
      "conversation_id": "uuid",
      "message": "I'd be happy to help with...",
      "role": "assistant",
      "created_at": "2023-06-04T12:34:58Z"
    }
  ]
}`}
                        </pre>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Code Examples</CardTitle>
                    <CardDescription>How to use the conversations API in different languages</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <div className="flex space-x-2 mb-4">
                        {["curl", "javascript", "python", "php", "ruby", "go"].map((lang) => (
                          <button
                            key={lang}
                            onClick={() => setActiveLanguage(lang)}
                            className={`px-3 py-1 text-sm rounded ${
                              activeLanguage === lang
                                ? "bg-black text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {lang === "javascript" ? "JavaScript" : lang.charAt(0).toUpperCase() + lang.slice(1)}
                          </button>
                        ))}
                      </div>

                      <div className="bg-gray-50 p-4 rounded-md">
                        <pre className="text-sm overflow-x-auto whitespace-pre-wrap">
                          {codeExamples.conversations[activeLanguage as keyof typeof codeExamples.conversations]}
                        </pre>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Using Conversation History</CardTitle>
                    <CardDescription>How to leverage conversation history for better AI responses</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-4">
                      Conversation history allows the AI to remember previous interactions and provide more coherent
                      responses. Here's how to use it effectively:
                    </p>
                    <ol className="list-decimal list-inside space-y-2">
                      <li>
                        <span className="font-medium">Start a new conversation</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Make a request to the chat endpoint without a conversation_id to start a new conversation.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Save the conversation_id</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          The response will include a conversation_id that you should save for future requests.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Continue the conversation</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Include the conversation_id in subsequent requests to continue the conversation.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Manage conversation history</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Use the conversations API to retrieve or delete conversation history as needed.
                        </p>
                      </li>
                    </ol>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "code-examples" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Code Examples</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Ready-to-use code examples for integrating with the Vectorize AI API.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Select an Endpoint</CardTitle>
                    <CardDescription>Choose an endpoint to see code examples</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex space-x-2 mb-6">
                      {["chat", "company", "conversations"].map((endpoint) => (
                        <button
                          key={endpoint}
                          onClick={() => setActiveEndpoint(endpoint)}
                          className={`px-3 py-1 text-sm rounded ${
                            activeEndpoint === endpoint
                              ? "bg-black text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {endpoint.charAt(0).toUpperCase() + endpoint.slice(1)}
                        </button>
                      ))}
                    </div>

                    <div className="flex space-x-2 mb-4">
                      {["curl", "javascript", "python", "php", "ruby", "go"].map((lang) => (
                        <button
                          key={lang}
                          onClick={() => setActiveLanguage(lang)}
                          className={`px-3 py-1 text-sm rounded ${
                            activeLanguage === lang
                              ? "bg-black text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {lang === "javascript" ? "JavaScript" : lang.charAt(0).toUpperCase() + lang.slice(1)}
                        </button>
                      ))}
                    </div>

                    <div className="bg-gray-50 p-4 rounded-md">
                      <pre className="text-sm overflow-x-auto whitespace-pre-wrap">
                        {
                          codeExamples[activeEndpoint as keyof typeof codeExamples][
                            activeLanguage as keyof (typeof codeExamples)["chat"]
                          ]
                        }
                      </pre>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Complete Application Example</CardTitle>
                    <CardDescription>A simple chat application using the Vectorize AI API</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-50 p-4 rounded-md">
                      <pre className="text-sm overflow-x-auto whitespace-pre-wrap">
                        {`// Simple chat application using the Vectorize AI API
// HTML:
// <div id="chat-container">
//   <div id="chat-messages"></div>
//   <form id="chat-form">
//     <input type="text" id="message-input" placeholder="Type your message..." />
//     <button type="submit">Send</button>
//   </form>
// </div>

const API_KEY = 'vectorize_your_api_key_here';
let conversationId = null;

document.getElementById('chat-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const messageInput = document.getElementById('message-input');
  const message = messageInput.value.trim();
  
  if (!message) return;
  
  // Add user message to chat
  addMessageToChat('user', message);
  messageInput.value = '';
  
  // Show loading indicator
  const loadingId = addLoadingIndicator();
  
  try {
    // Send message to API
    const response = await fetch('https://api.vectorize.in/v1/chat', {
      method: 'POST',
      headers: {
        'Authorization': \`Bearer \${API_KEY}\`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message,
        conversation_id: conversationId
      })
    });
    
    const data = await response.json();
    
    // Save conversation ID for future messages
    conversationId = data.conversation_id;
    
    // Remove loading indicator
    removeLoadingIndicator(loadingId);
    
    // Add AI response to chat
    addMessageToChat('assistant', data.response);
  } catch (error) {
    console.error('Error:', error);
    removeLoadingIndicator(loadingId);
    addMessageToChat('system', 'Error: Could not send message. Please try again.');
  }
});

function addMessageToChat(role, content) {
  const chatMessages = document.getElementById('chat-messages');
  const messageElement = document.createElement('div');
  messageElement.classList.add('message', role);
  messageElement.textContent = content;
  chatMessages.appendChild(messageElement);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addLoadingIndicator() {
  const id = Date.now();
  const chatMessages = document.getElementById('chat-messages');
  const loadingElement = document.createElement('div');
  loadingElement.classList.add('message', 'loading');
  loadingElement.id = \`loading-\${id}\`;
  loadingElement.textContent = 'Thinking...';
  chatMessages.appendChild(loadingElement);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return id;
}

function removeLoadingIndicator(id) {
  const loadingElement = document.getElementById(\`loading-\${id}\`);
  if (loadingElement) {
    loadingElement.remove();
  }
}`}
                      </pre>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "use-cases" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Use Cases</h1>
                  <p className="text-lg text-gray-600 mb-6">
                    Explore different ways to use the Vectorize AI API in your applications.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Customer Support</CardTitle>
                    <CardDescription>Automate customer support with AI-powered responses</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Use the Vectorize AI API to build a customer support chatbot that can answer common questions and
                      provide helpful information to your customers.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Integrate with your existing customer support platform</li>
                      <li>Provide 24/7 support without human intervention</li>
                      <li>Escalate complex issues to human agents when needed</li>
                      <li>Reduce response times and improve customer satisfaction</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Content Generation</CardTitle>
                    <CardDescription>
                      Generate high-quality content for your website or marketing materials
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Use the Vectorize AI API to generate blog posts, product descriptions, social media content, and
                      more.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Generate SEO-optimized blog post drafts</li>
                      <li>Create compelling product descriptions</li>
                      <li>Draft email marketing campaigns</li>
                      <li>Generate social media posts and captions</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Research Assistant</CardTitle>
                    <CardDescription>Help users find information and answer questions</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Use the Vectorize AI API to build a research assistant that can help users find information and
                      answer questions.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Summarize complex topics and research papers</li>
                      <li>Answer questions about specific domains</li>
                      <li>Provide explanations and examples</li>
                      <li>Help users learn new concepts</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Code Assistant</CardTitle>
                    <CardDescription>Help developers with coding questions and debugging</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Use the Vectorize AI API to build a code assistant that can help developers with coding questions,
                      debugging, and code reviews.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Explain code snippets and algorithms</li>
                      <li>Help debug errors and issues</li>
                      <li>Suggest code improvements and optimizations</li>
                      <li>Generate code examples and templates</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Educational Tools</CardTitle>
                    <CardDescription>Create interactive learning experiences</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Use the Vectorize AI API to build educational tools that can help students learn and understand
                      complex topics.
                    </p>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Create interactive quizzes and assessments</li>
                      <li>Provide personalized tutoring and explanations</li>
                      <li>Generate practice problems and exercises</li>
                      <li>Help students with homework and assignments</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "best-practices" && (
              <div className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold mb-4">Best Practices</h1>
                  <p className="text-lg text-gray-600 mb-6">Learn how to get the most out of the Vectorize AI API.</p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Optimizing API Usage</CardTitle>
                    <CardDescription>Tips for efficient and cost-effective API usage</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        <span className="font-medium">Use appropriate max_tokens values</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Set max_tokens based on your expected response length to avoid unnecessary token usage.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Implement caching</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Cache responses for common questions to reduce API calls and improve response times.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Use conversation history wisely</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Include conversation history only when context is needed to avoid unnecessary token usage.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Monitor your usage</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Keep track of your API usage to avoid hitting rate limits and optimize your application.
                        </p>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Writing Effective Prompts</CardTitle>
                    <CardDescription>How to craft prompts that get better AI responses</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        <span className="font-medium">Be specific and clear</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Provide clear instructions and context to get more accurate responses.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Use examples</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Include examples of the desired output format or style when possible.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Set the right tone</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Specify the tone and style you want (formal, casual, technical, etc.).
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Break down complex tasks</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          For complex requests, break them down into smaller, more manageable parts.
                        </p>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Error Handling</CardTitle>
                    <CardDescription>How to handle errors and edge cases gracefully</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        <span className="font-medium">Implement retry logic</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Implement exponential backoff for retrying failed requests.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Handle rate limits</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Check rate limit headers and implement appropriate waiting periods.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Validate inputs</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Validate user inputs before sending them to the API to avoid errors.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Provide fallback responses</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Have fallback responses ready for when the API is unavailable.
                        </p>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Security Considerations</CardTitle>
                    <CardDescription>Keep your API integration secure</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        <span className="font-medium">Secure API key storage</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Store API keys securely using environment variables or secure key management systems.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Validate user inputs</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Always validate and sanitize user inputs before sending them to the API.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Implement rate limiting</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Implement your own rate limiting to prevent abuse of your application.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Monitor usage patterns</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Monitor for unusual usage patterns that might indicate abuse or security issues.
                        </p>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Optimization</CardTitle>
                    <CardDescription>Tips for improving performance and user experience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="list-disc list-inside space-y-2">
                      <li>
                        <span className="font-medium">Use streaming responses</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          For long responses, consider implementing streaming to improve perceived performance.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Implement loading states</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Provide visual feedback to users while waiting for API responses.
                        </p>
                      </li>
                      <li>
                        <span className="font-medium">Optimize image sizes</span>
                        <p className="text-gray-600 mt-1 pl-6">
                          Compress images and use appropriate formats to reduce bandwidth usage.
                        </p>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
