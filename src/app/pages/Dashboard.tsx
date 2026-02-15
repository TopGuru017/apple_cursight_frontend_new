import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Shield, Plus, FileText, Clock } from 'lucide-react';

export function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Generate executive-ready FinOps reports</p>
        </div>

        {/* Primary CTA */}
        <Card className="p-12 mb-12 text-center bg-gradient-to-br from-blue-50 to-white border-2 border-blue-100">
          <Plus className="size-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Generate a new executive report</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Upload your AWS Cost & Usage Report and get AI-powered insights for your leadership
            team in minutes. Zero-Storage processing ensures your data privacy.
          </p>
          <Button size="lg" asChild>
            <Link to="/reports/new">Start New Report</Link>
          </Button>

          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
            <Shield className="size-4" />
            <span>Zero-Storage Processing — Your raw data is never stored</span>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" asChild>
            <Link to="/reports/new">
              <FileText className="size-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg mb-2">New Report</h3>
              <p className="text-sm text-gray-600">
                Generate a fresh executive report from your latest CUR data
              </p>
            </Link>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" asChild>
            <Link to="/history">
              <Clock className="size-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg mb-2">View History</h3>
              <p className="text-sm text-gray-600">
                Browse past reports and track month-over-month trends
              </p>
            </Link>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" asChild>
            <Link to="/subscription">
              <Shield className="size-10 text-blue-600 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Upgrade Plan</h3>
              <p className="text-sm text-gray-600">
                Unlock hybrid reports, history trends, and advanced insights
              </p>
            </Link>
          </Card>
        </div>

        {/* Getting Started */}
        <Card className="p-8 mt-12">
          <h2 className="text-2xl font-bold mb-6">How to get started</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 font-semibold">
                1
              </div>
              <div>
                <h3 className="font-semibold mb-1">Export your AWS CUR</h3>
                <p className="text-sm text-gray-600">
                  Download your Cost & Usage Report from AWS Billing Console (CSV or Parquet format)
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 font-semibold">
                2
              </div>
              <div>
                <h3 className="font-semibold mb-1">Upload and generate</h3>
                <p className="text-sm text-gray-600">
                  Upload your file or paste an S3 presigned link. Our AI processes it transiently.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 text-blue-600 font-semibold">
                3
              </div>
              <div>
                <h3 className="font-semibold mb-1">Review executive insights</h3>
                <p className="text-sm text-gray-600">
                  Get role-specific insights for CEO, CFO, CTO, COO with actionable recommendations
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
