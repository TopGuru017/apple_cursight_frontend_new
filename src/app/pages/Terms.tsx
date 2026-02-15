export function Terms() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-24">
        <h1 className="text-5xl font-bold mb-6">Terms of Service</h1>
        <p className="text-xl text-gray-600 mb-12">
          Last updated: February 14, 2026
        </p>

        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700">
              By creating a CurSight account, you agree to these Terms of Service. If you do not
              agree, you may not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
            <p className="text-gray-700 mb-4">
              CurSight provides AI-powered executive financial operations reporting based on AWS
              Cost & Usage Reports. The service processes your data transiently in memory and does
              not store raw billing data.
            </p>
            <p className="text-gray-700">
              We offer multiple subscription tiers with varying features and usage limits.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Subscription Plans</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">3.1 Plan Types</h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• <strong>Free:</strong> Limited trial access with basic features</li>
              <li>• <strong>Individual:</strong> Monthly reports with core executive summary</li>
              <li>• <strong>Pro:</strong> Hybrid reports, history trends, role insights, action checklist</li>
              <li>• <strong>Team:</strong> Multiple workspaces, shared history, admin controls</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Billing</h3>
            <p className="text-gray-700 mb-4">
              Subscriptions are billed monthly or annually in advance. All payments are processed
              securely through Stripe. We do not store your payment information.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">3.3 Plan Changes</h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• <strong>Upgrades:</strong> Take effect immediately. You will be charged a prorated amount for the remainder of your billing cycle.</li>
              <li>• <strong>Downgrades:</strong> Scheduled for the start of your next billing cycle. Your current plan remains active until then.</li>
              <li>• <strong>Cancellations:</strong> Your plan remains active until the end of the current billing period. No refunds for partial periods.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Data Usage and Privacy</h2>
            <p className="text-gray-700 mb-4">
              CurSight employs a Zero-Storage architecture. Raw CUR data is processed in memory and
              immediately discarded. See our{' '}
              <a href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</a> for
              complete details.
            </p>
            <p className="text-gray-700">
              You retain all ownership rights to your data. We claim no ownership over your CUR
              files or any derived insights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Account Deletion and Data Retention</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">5.1 Deletion Grace Period</h3>
            <p className="text-gray-700 mb-4">
              When you request account deletion or history deletion, we provide a 48-hour grace
              period. During this time:
            </p>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• You can cancel the deletion request</li>
              <li>• Your data remains accessible</li>
              <li>• A countdown timer is displayed in your account</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">5.2 Permanent Deletion</h3>
            <p className="text-gray-700">
              After the 48-hour grace period, deletion is permanent and cannot be undone. We will
              remove all associated data from our systems within 7 business days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Acceptable Use</h2>
            <p className="text-gray-700 mb-4">You agree not to:</p>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Upload malicious files or attempt to compromise our systems</li>
              <li>• Share account credentials with unauthorized users</li>
              <li>• Reverse engineer or attempt to extract our AI models</li>
              <li>• Use the service for any illegal purpose</li>
              <li>• Abuse rate limits or attempt to overload our infrastructure</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
            <p className="text-gray-700">
              CurSight and its underlying technology, including AI models and report templates, are
              proprietary and protected by intellectual property laws. The generated reports are
              yours to use, but our methodology and tools remain our property.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Service Availability</h2>
            <p className="text-gray-700">
              We strive for 99.9% uptime but do not guarantee uninterrupted access. We may perform
              scheduled maintenance with advance notice. We are not liable for service interruptions
              beyond our control.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
            <p className="text-gray-700">
              CurSight is provided "as is" without warranties. We are not liable for business
              decisions made based on our reports. Our total liability is limited to the amount you
              paid in the preceding 12 months.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Termination</h2>
            <p className="text-gray-700">
              We reserve the right to suspend or terminate accounts that violate these terms. You
              may terminate your account at any time from Settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Changes to Terms</h2>
            <p className="text-gray-700">
              We may update these terms with 30 days' notice via email. Continued use after changes
              take effect constitutes acceptance.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">12. Governing Law</h2>
            <p className="text-gray-700">
              These terms are governed by the laws of Delaware, USA. Disputes will be resolved in
              Delaware courts.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">13. Contact</h2>
            <p className="text-gray-700">
              For questions about these terms, contact us at{' '}
              <a href="mailto:legal@cursight.com" className="text-blue-600 hover:underline">
                legal@cursight.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
