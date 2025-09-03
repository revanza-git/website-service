---
client: "Confidential (Energy)"
industry: "Energy"
year: 2025
context: "Inventory reporting was manual across 6 systems with inconsistent spreadsheets."
problem: "Leadership lacked a single source of truth and weekly reports took 10–12 hours."
solution: "Built ETL to SQL Server, modeled core entities, and delivered a Power BI dashboard with row-level security."
impact: [
  "~80 staff-hours/month saved",
  "Same-day reporting instead of weekly",
  "Eliminated duplicate spreadsheets"
]
timeline: "5 weeks"
stack: ["SQL Server", "Power BI", "Astro docs", "Azure"]
---

## The Challenge

Our client, a major energy company, struggled with inventory visibility across multiple locations. Six different systems held pieces of the puzzle, and the finance team spent every Monday compiling reports in Excel.

## The Solution

We implemented a three-layer architecture:

1. **Data Layer**: Automated ETL jobs pulling from all six systems nightly
2. **Model Layer**: Clean, unified data model in SQL Server
3. **Presentation Layer**: Interactive Power BI dashboard with drill-down capabilities

## Key Features

- **Row-level security**: Each manager sees only their locations
- **Mobile-friendly**: Executives can check KPIs on the go
- **Alerts**: Automated emails for low stock or anomalies
- **Historical tracking**: 13-month rolling trends

## Results

The dashboard went live after 5 weeks. Within the first month:
- Report generation time dropped from 10 hours to instant
- Data accuracy improved with automated validation
- Management could make same-day decisions instead of waiting for weekly reports