# CurSight - FinOps Executive Reporting Demo

## Overview
This is a fully functional, clickable product demo for **CurSight**, a SaaS application that provides AI-powered executive FinOps reporting with a Zero-Storage privacy architecture.

## Key Features

### 🔐 Zero-Storage Architecture
- Raw AWS Cost & Usage Reports are processed transiently in memory
- Data is immediately discarded after report generation
- Only AI-generated metadata can optionally be saved for trends

### 👔 Executive-Focused
- Role-specific insights for CEO, CFO, CTO, and COO
- 8-section hybrid executive reports
- Actionable recommendations with priority rankings

### 💼 Complete SaaS Experience
- Multi-tier subscription plans (Free, Individual, Pro, Team)
- Stripe checkout integration (mocked)
- Optimistic UI updates with webhook verification simulation
- Deletion grace period (48 hours)

## Quick Start

**Visit `/guide`** to see the complete workflow guide with clickable links to all pages.

Or start at the home page (`/`) and click through:
1. Home → Sign Up → Dashboard → Generate Report → View Report

## Main Pages

### Public Pages
- `/` - Landing page
- `/privacy` - Zero-Storage privacy policy
- `/terms` - Terms of Service
- `/signin` - Sign in page
- `/signup` - Create account page

### Authenticated Pages
- `/dashboard` - Main dashboard
- `/subscription` - Pricing and plan management
- `/checkout` - Mock Stripe checkout
- `/reports/new` - Generate new report (3-step wizard)
- `/reports/view` - View detailed 8-section report
- `/history` - Historical reports and trends
- `/settings` - Account and privacy settings
- `/emails` - Email template previews

### Demo Helper
- `/guide` - Workflow guide with all clickable paths

## Application Flow

### 1. Marketing → Auth
```
Home → Privacy/Terms → Sign Up/Sign In → Dashboard
```

### 2. Subscription Flow
```
Dashboard → Subscription → Select Plan → Checkout → Success (Optimistic Update)
```

### 3. Report Generation
```
Dashboard → New Report → Select Month → Upload CUR → Processing → View Report
```

### 4. History Management
```
History → Enable History Modal → View Past Reports → Trends
```

### 5. Data Controls
```
Settings → Enable/Disable History → Delete History (48h grace) → Close Account (48h grace)
```

## Key UX Patterns

### Optimistic Updates
- Plan upgrades apply immediately while webhook verification completes in background
- Blue banner shows "Payment confirmed. Final verification in progress..."

### Deletion Grace Period
- 48-hour window to cancel deletion of history or account
- Red banner across app shows countdown timer
- Can cancel or delete immediately

### Trust Indicators
- Zero-Storage badge on upload screens
- Privacy explanations throughout
- SOC2-ready posture messaging

### Progressive Disclosure
- History feature requires opt-in with clear explanation
- Simple by default, powerful when needed

## Technical Stack

- **Framework**: React with React Router (Data Mode)
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **State Management**: React Context API
- **Mock Services**: Simulated Cognito auth, Stripe payments, webhook delays

## Design Principles

1. **Premium & Trustworthy**: Lots of whitespace, strong hierarchy, professional typography
2. **Executive-Friendly**: No technical jargon, business-first language
3. **Privacy-First**: Constant reminders of Zero-Storage architecture
4. **Clear Actions**: Every screen has obvious next steps
5. **Reassuring**: Calm microcopy, confirmation dialogs, grace periods

## Sample Data

The demo includes realistic sample data:
- Full executive report for January 2026
- Historical reports for Nov-Dec 2025
- Optimization scores, trends, and action items
- Realistic dollar amounts and insights

## Notes

- All authentication is mocked (any email/password works)
- Stripe checkout is simulated (no real payments)
- File uploads are simulated with progress bars
- All data is client-side only (resets on refresh)

## Extending the Demo

Key files to modify:
- `/src/app/data/sampleReport.ts` - Report data
- `/src/app/context/AppContext.tsx` - Global state
- `/src/app/pages/*` - Individual page components
- `/src/app/routes.tsx` - Add new routes

---

**Built with Figma Make** | February 2026
