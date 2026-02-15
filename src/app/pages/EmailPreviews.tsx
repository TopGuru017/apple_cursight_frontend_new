import { Card } from '../components/ui/card';
import { Mail } from 'lucide-react';

const emailTemplates = [
  {
    subject: 'Welcome to CurSight',
    title: 'Subscription Confirmation',
    body: `Dear Executive,

Thank you for subscribing to CurSight. Your account is now active.

Plan: Individual
Billing: $99/month
Next billing date: March 14, 2026

You can now generate executive-ready FinOps reports with complete privacy protection. Your raw AWS Cost & Usage Reports are processed transiently and never stored.

Get started: Sign in to your dashboard and upload your first CUR file.

If you have questions, our team is here to help.

Best regards,
The CurSight Team

---
CurSight | Zero-Storage FinOps Reporting
privacy@cursight.com`,
  },
  {
    subject: 'Upgrade Successful - You\'re Pro',
    title: 'Upgrade Successful',
    body: `Dear Executive,

Your plan upgrade is complete. Welcome to CurSight Pro.

Previous plan: Individual
New plan: Pro
Effective: Immediately
Prorated charge: $166.67

You now have access to:
• Hybrid 8-section executive reports
• Role-specific insights for CEO/CFO/CTO/COO
• Executive action checklists with priorities
• Month-over-month trend analysis
• Priority support

Your next full billing cycle begins March 14, 2026 at $299/month.

Sign in to start using your Pro features.

Best regards,
The CurSight Team

---
CurSight | Zero-Storage FinOps Reporting
privacy@cursight.com`,
  },
  {
    subject: 'Downgrade Scheduled for Next Billing Cycle',
    title: 'Downgrade Scheduled',
    body: `Dear Executive,

Your plan change request has been received.

Current plan: Pro (remains active until March 14, 2026)
Scheduled plan: Individual
Effective date: March 14, 2026
New rate: $99/month

Until March 14, you'll continue to have access to all Pro features. After that date, your account will transition to Individual with these features:
• Monthly executive reports
• Core optimization insights
• Unlimited report generation

You can cancel this change or upgrade again at any time from your subscription settings.

Best regards,
The CurSight Team

---
CurSight | Zero-Storage FinOps Reporting
privacy@cursight.com`,
  },
  {
    subject: 'Deletion Reminder - 24 hours remaining',
    title: 'Deletion Scheduled - Action Required',
    body: `Dear Executive,

This is a reminder that you have scheduled deletion of your CurSight data.

Time remaining: 24 hours
Scheduled deletion: February 15, 2026 at 2:30 PM

What will be deleted:
• All stored report history (AI-generated metadata only)
• Account preferences and settings
• Subscription details

To cancel this deletion:
1. Sign in to your CurSight account
2. Go to Settings
3. Click "Cancel Deletion"

If you take no action, deletion will proceed automatically in 24 hours. This cannot be undone.

Need help? Contact us immediately.

Best regards,
The CurSight Team

---
CurSight | Zero-Storage FinOps Reporting
privacy@cursight.com | support@cursight.com`,
  },
];

export function EmailPreviews() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Email Templates</h1>
          <p className="text-gray-600">Preview of customer communications</p>
        </div>

        <div className="space-y-8">
          {emailTemplates.map((template, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="bg-blue-600 text-white p-4 flex items-center gap-3">
                <Mail className="size-5" />
                <div>
                  <p className="font-semibold">{template.title}</p>
                  <p className="text-sm text-blue-100">Subject: {template.subject}</p>
                </div>
              </div>
              <div className="p-6 bg-white">
                <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700">
                  {template.body}
                </pre>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}