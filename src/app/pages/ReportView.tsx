import { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Checkbox } from '../components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { Shield, Download, TrendingDown, TrendingUp, FileText } from 'lucide-react';
import { sampleReport, ActionItem } from '../data/sampleReport';

export function ReportView() {
  const [actionItems, setActionItems] = useState<ActionItem[]>(sampleReport.actionChecklist);

  const toggleAcknowledged = (index: number) => {
    const updated = [...actionItems];
    updated[index].acknowledged = !updated[index].acknowledged;
    setActionItems(updated);
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Executive Report</h1>
              <p className="text-gray-600">
                {sampleReport.month} • Generated {new Date(sampleReport.generatedDate).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Account: {sampleReport.accountName}
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">
                <Download className="size-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline">
                <Download className="size-4 mr-2" />
                Export JSON
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Shield className="size-4" />
            <span>Raw CUR data discarded after analysis</span>
          </div>
        </div>

        <div className="space-y-8">
          {/* 1. Executive Summary */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Executive Summary</h2>
            <div className="space-y-3 mb-6">
              {sampleReport.executiveSummary.highlights.map((highlight, index) => (
                <div key={index} className="flex gap-3">
                  <span className="text-blue-600 font-bold">•</span>
                  <p className="text-gray-700">{highlight}</p>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="font-semibold mb-2">What changed since last month:</p>
              <p className="text-gray-700">{sampleReport.executiveSummary.changedSinceLastMonth}</p>
            </div>
          </Card>

          {/* 2. Optimization Score */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Optimization Score</h2>
            <div className="grid md:grid-cols-5 gap-6">
              <div className="md:col-span-2 flex items-center justify-center">
                <div className="text-center">
                  <div className={`text-7xl font-bold ${getScoreColor(sampleReport.optimizationScore.overall)}`}>
                    {sampleReport.optimizationScore.overall}
                  </div>
                  <p className="text-gray-600 mt-2">Overall Score</p>
                  <p className="text-sm text-gray-500">(target: 75+)</p>
                </div>
              </div>
              <div className="md:col-span-3 space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Waste Reduction</span>
                    <span className={getScoreColor(sampleReport.optimizationScore.waste)}>
                      {sampleReport.optimizationScore.waste}%
                    </span>
                  </div>
                  <Progress value={sampleReport.optimizationScore.waste} />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Commitment Coverage</span>
                    <span className={getScoreColor(sampleReport.optimizationScore.commitmentCoverage)}>
                      {sampleReport.optimizationScore.commitmentCoverage}%
                    </span>
                  </div>
                  <Progress value={sampleReport.optimizationScore.commitmentCoverage} />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Anomaly Risk</span>
                    <span className={getScoreColor(sampleReport.optimizationScore.anomalyRisk)}>
                      {sampleReport.optimizationScore.anomalyRisk}%
                    </span>
                  </div>
                  <Progress value={sampleReport.optimizationScore.anomalyRisk} />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold">Governance</span>
                    <span className={getScoreColor(sampleReport.optimizationScore.governance)}>
                      {sampleReport.optimizationScore.governance}%
                    </span>
                  </div>
                  <Progress value={sampleReport.optimizationScore.governance} />
                </div>
              </div>
            </div>
          </Card>

          {/* 3. CEO Insights */}
          <Card className="p-8">
            <div className="flex items-center gap-2 mb-6">
              <Badge>CEO</Badge>
              <h2 className="text-2xl font-bold">CEO Insights</h2>
            </div>
            <div className="space-y-4">
              {sampleReport.roleInsights.ceo.map((insight, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* 4. CFO Insights */}
          <Card className="p-8">
            <div className="flex items-center gap-2 mb-6">
              <Badge>CFO</Badge>
              <h2 className="text-2xl font-bold">CFO Insights</h2>
            </div>
            <div className="space-y-4">
              {sampleReport.roleInsights.cfo.map((insight, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* 5. CTO Insights */}
          <Card className="p-8">
            <div className="flex items-center gap-2 mb-6">
              <Badge>CTO</Badge>
              <h2 className="text-2xl font-bold">CTO Insights</h2>
            </div>
            <div className="space-y-4">
              {sampleReport.roleInsights.cto.map((insight, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* 6. COO Insights */}
          <Card className="p-8">
            <div className="flex items-center gap-2 mb-6">
              <Badge>COO</Badge>
              <h2 className="text-2xl font-bold">COO Insights</h2>
            </div>
            <div className="space-y-4">
              {sampleReport.roleInsights.coo.map((insight, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">{insight}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* 7. Executive Action Checklist */}
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-6">Executive Action Checklist</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12"></TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Effort</TableHead>
                  <TableHead>Confidence</TableHead>
                  <TableHead>Est. Monthly Savings</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Priority</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {actionItems
                  .sort((a, b) => a.priority - b.priority)
                  .map((item, index) => (
                    <TableRow
                      key={index}
                      className={item.acknowledged ? 'opacity-50' : ''}
                    >
                      <TableCell>
                        <Checkbox
                          checked={item.acknowledged}
                          onCheckedChange={() => toggleAcknowledged(index)}
                        />
                      </TableCell>
                      <TableCell className="font-medium">{item.action}</TableCell>
                      <TableCell>
                        <Badge variant={item.effort === 'S' ? 'secondary' : item.effort === 'M' ? 'default' : 'destructive'}>
                          {item.effort}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={item.confidence === 'High' ? 'default' : item.confidence === 'Med' ? 'secondary' : 'outline'}>
                          {item.confidence}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {item.savings > 0 ? (
                          <span className="font-semibold text-green-600">
                            ${item.savings.toLocaleString()}
                          </span>
                        ) : (
                          <span className="text-gray-400">—</span>
                        )}
                      </TableCell>
                      <TableCell>{item.owner}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className={`size-2 rounded-full ${
                                i < item.priority ? 'bg-blue-600' : 'bg-gray-200'
                              }`}
                            />
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </Card>

          {/* 8. MoM Trend Snapshot */}
          {sampleReport.momTrends ? (
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Month-over-Month Trend Snapshot</h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-2">Total Spend</p>
                  <p className="text-3xl font-bold mb-1">
                    ${(sampleReport.momTrends.totalSpend.current / 1000).toFixed(0)}K
                  </p>
                  <div className="flex items-center gap-1 text-sm">
                    {sampleReport.momTrends.totalSpend.change < 0 ? (
                      <>
                        <TrendingDown className="size-4 text-green-600" />
                        <span className="text-green-600 font-semibold">
                          {Math.abs(sampleReport.momTrends.totalSpend.change)}%
                        </span>
                      </>
                    ) : (
                      <>
                        <TrendingUp className="size-4 text-red-600" />
                        <span className="text-red-600 font-semibold">
                          {sampleReport.momTrends.totalSpend.change}%
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-2">Top Service</p>
                  <p className="text-xl font-bold mb-1">{sampleReport.momTrends.topService.name}</p>
                  <p className="text-sm text-gray-600">
                    ${(sampleReport.momTrends.topService.spend / 1000).toFixed(0)}K
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-2">Savings Identified</p>
                  <p className="text-3xl font-bold text-green-600">
                    ${(sampleReport.momTrends.savingsIdentified / 1000).toFixed(0)}K
                  </p>
                  <p className="text-sm text-gray-600">per month</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-2">Score Trend</p>
                  <div className="flex items-end gap-1 h-16">
                    {sampleReport.momTrends.scoreTrend.map((score, index) => (
                      <div
                        key={index}
                        className="flex-1 bg-blue-600 rounded-t"
                        style={{ height: `${score}%` }}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Last 5 months</p>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-8 bg-blue-50 border-2 border-blue-200">
              <div className="text-center">
                <FileText className="size-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Enable History for Trends</h2>
                <p className="text-gray-600 mb-4">
                  Track month-over-month changes by enabling History in your settings. We only store
                  AI-generated metadata—never your raw CUR data.
                </p>
                <Button>Enable History (Zero-Storage safe)</Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
