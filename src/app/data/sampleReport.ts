export interface ActionItem {
  action: string;
  effort: 'S' | 'M' | 'L';
  confidence: 'Low' | 'Med' | 'High';
  savings: number;
  owner: string;
  priority: number;
  acknowledged: boolean;
}

export interface ReportData {
  month: string;
  generatedDate: string;
  accountName: string;
  executiveSummary: {
    highlights: string[];
    changedSinceLastMonth: string;
  };
  optimizationScore: {
    overall: number;
    waste: number;
    commitmentCoverage: number;
    anomalyRisk: number;
    governance: number;
  };
  roleInsights: {
    ceo: string[];
    cfo: string[];
    cto: string[];
    coo: string[];
  };
  actionChecklist: ActionItem[];
  momTrends?: {
    totalSpend: { current: number; previous: number; change: number };
    topService: { name: string; spend: number };
    savingsIdentified: number;
    scoreTrend: number[];
  };
}

export const sampleReport: ReportData = {
  month: 'January 2026',
  generatedDate: '2026-02-14',
  accountName: 'Acme Corp Production',
  executiveSummary: {
    highlights: [
      'Total cloud spend decreased 12% month-over-month to $847K',
      'Identified $127K in monthly optimization opportunities',
      'EC2 commitment coverage improved to 73% (up from 58%)',
      'Detected 3 cost anomalies requiring immediate attention',
      'Overall optimization score: 68/100 (target: 75+)',
    ],
    changedSinceLastMonth:
      'Spend reduction driven by rightsizing 47 underutilized instances and improved Reserved Instance coverage. New anomaly in S3 storage costs detected.',
  },
  optimizationScore: {
    overall: 68,
    waste: 62,
    commitmentCoverage: 73,
    anomalyRisk: 58,
    governance: 79,
  },
  roleInsights: {
    ceo: [
      'Cloud efficiency improved 12% this month, directly impacting EBITDA by ~$150K annually',
      'Current trajectory shows 18-month payback on RI commitments',
      'Anomaly in data storage suggests potential shadow IT or unplanned project expansion',
    ],
    cfo: [
      'Primary cost driver: EC2 ($412K, -15% MoM) due to rightsizing initiatives',
      'S3 costs increased unexpectedly by 34% ($87K) — requires budget review',
      'Forecast: Feb spend likely $820K ± 8% based on current usage patterns',
      'Commitment risk: $230K in underutilized RIs expiring in Q2',
    ],
    cto: [
      'Top efficiency opportunity: migrate 23 workloads from gp2 to gp3 EBS volumes (~$18K/month savings)',
      'Detected legacy t2.medium instances running non-critical workloads — migration to Graviton candidates',
      'Architecture insight: 67% of Lambda invocations over-provisioned on memory',
    ],
    coo: [
      'Team ownership gaps: 14% of resources lack cost center tags',
      'Recommend establishing monthly FinOps review with engineering leads',
      'Process improvement: automate instance start/stop schedules for dev/test environments (~$31K/month impact)',
    ],
  },
  actionChecklist: [
    {
      action: 'Migrate EBS volumes from gp2 to gp3',
      effort: 'M',
      confidence: 'High',
      savings: 18400,
      owner: 'CTO',
      priority: 1,
      acknowledged: false,
    },
    {
      action: 'Investigate S3 storage anomaly (34% increase)',
      effort: 'S',
      confidence: 'High',
      savings: 0,
      owner: 'CFO',
      priority: 1,
      acknowledged: false,
    },
    {
      action: 'Implement dev/test auto-shutdown schedules',
      effort: 'M',
      confidence: 'Med',
      savings: 31200,
      owner: 'COO',
      priority: 2,
      acknowledged: false,
    },
    {
      action: 'Rightsize over-provisioned Lambda functions',
      effort: 'L',
      confidence: 'Med',
      savings: 12800,
      owner: 'CTO',
      priority: 2,
      acknowledged: false,
    },
    {
      action: 'Review and update cost center tagging',
      effort: 'S',
      confidence: 'High',
      savings: 0,
      owner: 'COO',
      priority: 3,
      acknowledged: false,
    },
    {
      action: 'Evaluate Graviton migration for t2 instances',
      effort: 'L',
      confidence: 'Med',
      savings: 24600,
      owner: 'CTO',
      priority: 3,
      acknowledged: false,
    },
    {
      action: 'Address expiring RIs in Q2 ($230K)',
      effort: 'M',
      confidence: 'High',
      savings: 47000,
      owner: 'CFO',
      priority: 1,
      acknowledged: false,
    },
  ],
  momTrends: {
    totalSpend: { current: 847000, previous: 963000, change: -12 },
    topService: { name: 'EC2', spend: 412000 },
    savingsIdentified: 127000,
    scoreTrend: [52, 58, 61, 64, 68],
  },
};

export const historicalReports: Omit<ReportData, 'roleInsights' | 'actionChecklist'>[] = [
  {
    month: 'January 2026',
    generatedDate: '2026-02-14',
    accountName: 'Acme Corp Production',
    executiveSummary: {
      highlights: ['Total spend: $847K', 'Optimization opportunities: $127K'],
      changedSinceLastMonth: 'Improved efficiency',
    },
    optimizationScore: {
      overall: 68,
      waste: 62,
      commitmentCoverage: 73,
      anomalyRisk: 58,
      governance: 79,
    },
    momTrends: {
      totalSpend: { current: 847000, previous: 963000, change: -12 },
      topService: { name: 'EC2', spend: 412000 },
      savingsIdentified: 127000,
      scoreTrend: [52, 58, 61, 64, 68],
    },
  },
  {
    month: 'December 2025',
    generatedDate: '2026-01-12',
    accountName: 'Acme Corp Production',
    executiveSummary: {
      highlights: ['Total spend: $963K', 'Optimization opportunities: $142K'],
      changedSinceLastMonth: 'Increased holiday traffic',
    },
    optimizationScore: {
      overall: 64,
      waste: 58,
      commitmentCoverage: 68,
      anomalyRisk: 62,
      governance: 75,
    },
    momTrends: {
      totalSpend: { current: 963000, previous: 921000, change: 4.6 },
      topService: { name: 'EC2', spend: 487000 },
      savingsIdentified: 142000,
      scoreTrend: [52, 58, 61, 64],
    },
  },
  {
    month: 'November 2025',
    generatedDate: '2025-12-08',
    accountName: 'Acme Corp Production',
    executiveSummary: {
      highlights: ['Total spend: $921K', 'Optimization opportunities: $156K'],
      changedSinceLastMonth: 'Steady state',
    },
    optimizationScore: {
      overall: 61,
      waste: 54,
      commitmentCoverage: 65,
      anomalyRisk: 65,
      governance: 72,
    },
  },
];
