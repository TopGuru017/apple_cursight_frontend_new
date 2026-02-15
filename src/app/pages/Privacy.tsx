import { Shield, CheckCircle2, XCircle } from 'lucide-react';
import { Card } from '../components/ui/card';

export function Privacy() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <Shield className="size-16 text-blue-600 mx-auto mb-6" />
          <h1 className="text-5xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-xl text-gray-600">
            Your data privacy is our architecture, not just our promise.
          </p>
        </div>

        {/* Zero-Storage Statement */}
        <Card className="p-8 mb-12 border-2 border-blue-200 bg-blue-50">
          <h2 className="text-2xl font-bold mb-4">Zero-Storage Commitment</h2>
          <p className="text-lg mb-4">
            <strong>Raw CUR data is processed transiently in memory and is not stored.</strong>
          </p>
          <p className="text-gray-700">
            When you upload or provide access to your AWS Cost & Usage Report, we process it
            entirely in memory. Once your executive report is generated, the raw CUR data is
            immediately discarded. We do not write it to disk, we do not back it up, and we do not
            retain it in any form.
          </p>
        </Card>

        {/* What is Stored vs Not Stored */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <XCircle className="size-6 text-red-600" />
              <h3 className="text-xl font-semibold">NOT Stored</h3>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-2">
                <span className="text-red-600">•</span>
                <span>Raw AWS Cost & Usage Report files</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span>
                <span>Line-item billing data</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span>
                <span>Resource IDs or account identifiers</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span>
                <span>Granular usage metrics</span>
              </li>
              <li className="flex gap-2">
                <span className="text-red-600">•</span>
                <span>Any data that could reconstruct your bill</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="size-6 text-green-600" />
              <h3 className="text-xl font-semibold">Optionally Stored</h3>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-2">
                <span className="text-green-600">•</span>
                <span>AI-generated executive summary</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">•</span>
                <span>Optimization score (single number)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">•</span>
                <span>Top 3-5 recommended actions</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">•</span>
                <span>Month-over-month trend metadata</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">•</span>
                <span>Report generation timestamp</span>
              </li>
            </ul>
            <p className="text-sm text-gray-500 mt-4">
              * History storage can be disabled in Settings at any time
            </p>
          </Card>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">Data Collection</h2>
            <p className="text-gray-700 mb-4">
              We collect only the minimum data necessary to provide the CurSight service:
            </p>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Account email and authentication credentials (via AWS Cognito)</li>
              <li>• Subscription and billing information (via Stripe)</li>
              <li>
                • AI-generated report metadata (only if you enable History in your account settings)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Data Processing</h2>
            <p className="text-gray-700 mb-4">
              When you generate a report, your CUR file is:
            </p>
            <ol className="space-y-2 text-gray-700 ml-6 list-decimal">
              <li>Uploaded to a secure, ephemeral processing environment</li>
              <li>Parsed and analyzed entirely in memory</li>
              <li>Processed by AI to generate executive insights</li>
              <li>Immediately discarded upon completion or error</li>
            </ol>
            <p className="text-gray-700 mt-4">
              This entire process typically completes within 2-5 minutes. No trace of your raw data
              remains after processing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
            <p className="text-gray-700 mb-4">
              <strong>Report Metadata:</strong> If you enable History, we retain AI-generated report
              summaries indefinitely until you delete them or close your account.
            </p>
            <p className="text-gray-700 mb-4">
              <strong>Account Data:</strong> Your email and subscription information is retained
              while your account is active.
            </p>
            <p className="text-gray-700">
              <strong>Deletion:</strong> You may delete all report history or close your account at
              any time from Settings. We provide a 48-hour grace period for accidental deletions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Data Sharing</h2>
            <p className="text-gray-700">
              We do not sell, rent, or share your data with third parties. We use trusted
              infrastructure providers (AWS for compute, Stripe for payments) who process data on our
              behalf under strict contractual obligations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Security</h2>
            <p className="text-gray-700 mb-4">We implement industry-standard security measures:</p>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• All data in transit is encrypted (TLS 1.3)</li>
              <li>• Authentication via AWS Cognito with MFA support</li>
              <li>• Role-based access controls</li>
              <li>• Regular security audits and monitoring</li>
              <li>• SOC2-ready posture and practices</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
            <p className="text-gray-700 mb-4">You have the right to:</p>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Access all data we store about you</li>
              <li>• Delete your report history at any time</li>
              <li>• Close your account and request full data deletion</li>
              <li>• Disable History storage and use CurSight in fully transient mode</li>
              <li>• Export your report metadata in JSON format</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Contact</h2>
            <p className="text-gray-700">
              For privacy questions or data requests, contact us at{' '}
              <a href="mailto:privacy@cursight.com" className="text-blue-600 hover:underline">
                privacy@cursight.com
              </a>
            </p>
          </section>

          <section className="pt-8 border-t">
            <p className="text-sm text-gray-500">Last updated: February 14, 2026</p>
          </section>
        </div>
      </div>
    </div>
  );
}
