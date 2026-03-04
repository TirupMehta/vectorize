"use client"

import { useEffect } from "react"
import Navigation from "@/components/navigation"

export default function TermsPage() {
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      <div className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-sm text-gray-600 mb-8">Last updated: March 4, 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p className="text-lg">
            This API Terms of Service ("Agreement") is a legal agreement between you ("Developer", "you") and Vectorize ("Company", "we", "us") governing your use of the Vectorize API, software development kits, and related documentation (collectively, the "API").
          </p>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-black mb-3">1. License and Access</h2>
            <p className="mb-3">
              Subject to your compliance with this Agreement, Vectorize grants you a limited, non-exclusive, non-sublicensable, non-transferrable, non-assignable, revocable license to access and use the API to develop, test, and support your application.
            </p>
            <p>
              You may not use the API in any manner that violates any laws, infringes any rights of any person or entity, or violates this Agreement.
            </p>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-black mb-3">2. API Usage Restrictions</h2>
            <p className="mb-3">When using the Vectorize API, you must not:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>Share your API key or use another developer's API key.</li>
              <li>Reverse engineer, decompile, or disassemble the API.</li>
              <li>Use the API to transmit malware, viruses, or other harmful code.</li>
              <li>Substantially replicate products or services offered by Vectorize.</li>
              <li>Use the API for high-risk activities where failure could lead to death or injury.</li>
            </ul>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-black mb-3">3. Rate Limits and Fair Use</h2>
            <p>
              You agree not to attempt to circumvent the rate limitations established for your account tier. Vectorize may, at its sole discretion, adjust rate limits, throttle your requests, or suspend your access if your usage negatively impacts the stability of our infrastructure.
            </p>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-black mb-3">4. Intellectual Property</h2>
            <p>
              Vectorize retains all right, title, and interest in and to the API, including all intellectual property rights therein. You agree not to obscure, remove, or alter any proprietary notices displayed by the API. You retain ownership of your application and any data you transmit through the API.
            </p>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-black mb-3">5. Disclaimer of Warranties</h2>
            <p className="uppercase text-sm tracking-wide font-semibold mb-2">The API is provided "As Is" and "As Available".</p>
            <p>
              Vectorize disclaims all warranties, express or implied, including the implied warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the API will be uninterrupted, error-free, or completely secure.
            </p>
          </div>

          <div className="pt-4">
            <h2 className="text-xl font-bold text-black mb-3">6. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Vectorize shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your access to or use of the API.
            </p>
          </div>

          <div className="pt-4 mt-8 pt-8 border-t border-gray-200">
            <p className="text-sm">
              For legal inquiries or questions regarding this Agreement, please contact our legal team at <a href="mailto:contact@vectorize.in" className="text-blue-600 hover:underline font-medium">contact@vectorize.in</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
