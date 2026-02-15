import { Link } from 'react-router';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Shield, Zap, TrendingUp, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Demo Guide Banner */}
      <div className="bg-blue-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-3 text-sm">
          <span>👋 This is a clickable product demo.</span>
          <Link to="/guide" className="underline font-semibold hover:text-blue-100 flex items-center gap-1">
            View the workflow guide <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold mb-6 tracking-tight">
            Executive-ready FinOps reports in minutes
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Zero-Storage privacy. Built for leadership.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/signup">Start Trial</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/signin">Sign In</Link>
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
            <Shield className="size-4" />
            <span>Zero-Storage Processing • SOC2-ready posture</span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">How it works</h2>
        <div className="grid grid-cols-3 gap-12">
          <Card className="p-8">
            <div className="size-12 rounded-lg bg-blue-100 flex items-center justify-center mb-6">
              <span className="text-2xl font-bold text-blue-600">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Connect / Upload CUR</h3>
            <p className="text-gray-600">
              Upload your AWS Cost & Usage Report or provide an S3 presigned link. We process it
              transiently in memory.
            </p>
          </Card>

          <Card className="p-8">
            <div className="size-12 rounded-lg bg-blue-100 flex items-center justify-center mb-6">
              <span className="text-2xl font-bold text-blue-600">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Generate Hybrid Report</h3>
            <p className="text-gray-600">
              AI analyzes your data and creates executive insights for CEO, CFO, CTO, and COO with
              actionable recommendations.
            </p>
          </Card>

          <Card className="p-8">
            <div className="size-12 rounded-lg bg-blue-100 flex items-center justify-center mb-6">
              <span className="text-2xl font-bold text-blue-600">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-3">Optional trend history</h3>
            <p className="text-gray-600">
              Choose to save AI-generated metadata for month-over-month trends. Raw CUR data is
              never stored.
            </p>
          </Card>
        </div>
      </section>

      {/* Zero-Storage Explanation */}
      <section className="max-w-7xl mx-auto px-6 py-24 bg-blue-50 rounded-3xl my-24">
        <div className="text-center max-w-3xl mx-auto">
          <Shield className="size-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Zero-Storage Architecture</h2>
          <p className="text-xl text-gray-700 mb-8">
            Your raw AWS Cost & Usage Report data is processed in memory and discarded immediately.
            We never store your sensitive financial data.
          </p>
          <div className="bg-white rounded-xl p-8 text-left">
            <div className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">In-Memory Processing</p>
                  <p className="text-sm text-gray-600">
                    CUR files are loaded transiently and analyzed in real-time
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Immediate Discard</p>
                  <p className="text-sm text-gray-600">
                    Raw data is discarded after report generation completes
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Optional Metadata Only</p>
                  <p className="text-sm text-gray-600">
                    Only AI-generated insights and summary metrics may be retained (with your
                    permission)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personas */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16">Built for C-suite executives</h2>
        <div className="grid grid-cols-4 gap-8">
          <Card className="p-6">
            <Users className="size-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">CEO</h3>
            <p className="text-sm text-gray-600">
              Business risk and opportunity framing. Clear impact on EBITDA and strategic initiatives.
            </p>
          </Card>

          <Card className="p-6">
            <TrendingUp className="size-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">CFO</h3>
            <p className="text-sm text-gray-600">
              Cost drivers, variance explanations, forecast accuracy, and commitment risk assessment.
            </p>
          </Card>

          <Card className="p-6">
            <Zap className="size-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">CTO</h3>
            <p className="text-sm text-gray-600">
              Architecture efficiency levers, workload optimization opportunities, and technical debt
              insights.
            </p>
          </Card>

          <Card className="p-6">
            <Shield className="size-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-semibold mb-2">COO</h3>
            <p className="text-sm text-gray-600">
              Operational stability metrics, process improvements, and team accountability frameworks.
            </p>
          </Card>
        </div>
      </section>

      {/* Social Proof */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <p className="text-center text-gray-500 mb-8">Trusted by forward-thinking organizations</p>
        <div className="flex justify-center gap-12 items-center opacity-40">
          <div className="text-2xl font-bold">ACME</div>
          <div className="text-2xl font-bold">GlobalTech</div>
          <div className="text-2xl font-bold">DataCorp</div>
          <div className="text-2xl font-bold">CloudFirst</div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-bold mb-6">Simple, transparent pricing</h2>
        <p className="text-xl text-gray-600 mb-12">
          Choose the plan that fits your organization
        </p>
        <Button size="lg" asChild>
          <Link to="/subscription">View Pricing</Link>
        </Button>
      </section>
    </div>
  );
}