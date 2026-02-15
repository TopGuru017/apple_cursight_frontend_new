import { useState } from 'react';
import { Link } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Shield, TrendingDown, TrendingUp, FileText } from 'lucide-react';
import { historicalReports } from '../data/sampleReport';

export function History() {
  const { historyEnabled, setHistoryEnabled } = useApp();
  const [showEnableDialog, setShowEnableDialog] = useState(!historyEnabled);

  const handleEnableHistory = () => {
    setHistoryEnabled(true);
    setShowEnableDialog(false);
  };

  if (!historyEnabled) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <Card className="p-12 text-center">
            <FileText className="size-16 text-blue-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">History Not Enabled</h1>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Enable History to track your reports over time and view month-over-month trends. We
              only store AI-generated metadata—never your raw CUR data.
            </p>
            <Button size="lg" onClick={() => setShowEnableDialog(true)}>
              Enable History
            </Button>
          </Card>

          <Dialog open={showEnableDialog} onOpenChange={setShowEnableDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Enable History?</DialogTitle>
                <DialogDescription>
                  Track your executive reports over time with complete privacy protection.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-4">
                <div className="flex items-start gap-3">
                  <Shield className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">What we store:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• AI-generated executive summary</li>
                      <li>• Optimization scores and trends</li>
                      <li>• Top recommendations</li>
                      <li>• Report generation timestamps</li>
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Shield className="size-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold mb-1">What we NEVER store:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Raw CUR files</li>
                      <li>• Line-item billing data</li>
                      <li>• Resource IDs or account details</li>
                    </ul>
                  </div>
                </div>

                <p className="text-sm text-gray-600">
                  You can disable History or delete all stored reports at any time from Settings.
                </p>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setShowEnableDialog(false)}>
                  Not Now
                </Button>
                <Button onClick={handleEnableHistory}>Enable History</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Report History</h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Shield className="size-4" />
            <span>Stored: AI-generated report metadata only</span>
          </div>
        </div>

        <div className="space-y-4">
          {historicalReports.map((report, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <Link to="/reports/view">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold">{report.month}</h3>
                      <Badge variant={report.optimizationScore.overall >= 70 ? 'default' : 'secondary'}>
                        Score: {report.optimizationScore.overall}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Total Spend</p>
                        <div className="flex items-center gap-2">
                          <p className="text-2xl font-bold">
                            ${(report.momTrends?.totalSpend.current ?? 0 / 1000).toFixed(0)}K
                          </p>
                          {report.momTrends && (
                            <div className="flex items-center gap-1">
                              {report.momTrends.totalSpend.change < 0 ? (
                                <>
                                  <TrendingDown className="size-4 text-green-600" />
                                  <span className="text-sm text-green-600 font-semibold">
                                    {Math.abs(report.momTrends.totalSpend.change)}%
                                  </span>
                                </>
                              ) : (
                                <>
                                  <TrendingUp className="size-4 text-red-600" />
                                  <span className="text-sm text-red-600 font-semibold">
                                    {report.momTrends.totalSpend.change}%
                                  </span>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 mb-1">Top Opportunity</p>
                        <p className="font-semibold">
                          {report.executiveSummary.highlights[1] || 'Various optimizations'}
                        </p>
                      </div>

                      <div>
                        <p className="text-sm text-gray-600 mb-1">Savings Identified</p>
                        <p className="text-2xl font-bold text-green-600">
                          ${(report.momTrends?.savingsIdentified ?? 0 / 1000).toFixed(0)}K
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500">
                      Generated {new Date(report.generatedDate).toLocaleDateString()}
                    </p>
                  </div>

                  <Button variant="outline">View Report</Button>
                </div>
              </Link>
            </Card>
          ))}
        </div>

        {historicalReports.length === 0 && (
          <Card className="p-12 text-center">
            <FileText className="size-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No reports generated yet</p>
          </Card>
        )}
      </div>
    </div>
  );
}
