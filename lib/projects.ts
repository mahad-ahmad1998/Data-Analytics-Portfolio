export interface Project {
  id: string;
  title: string;
  category: 'powerbi' | 'sql';
  tagline: string;
  businessProblem: string;
  solution: string;
  kpis: string[];
  insights: string[];
  tools: string[];
  images: string[];
  sqlExamples?: { title: string; code: string }[];
}

export const projects: Project[] = [
  {
    id: 'marketing-funnel',
    title: 'Marketing Funnel & Lead Performance Analytics',
    category: 'powerbi',
    tagline: 'End-to-end visibility into campaign performance, lead conversion, and funnel optimization across 7,500+ leads.',
    businessProblem:
      'The marketing team lacked a unified view of lead progression across campaigns. With 3,400+ leads generated weekly and multiple teams (PS, HC, ENT, SMB, GAM) operating in silos, leadership had no way to identify bottlenecks in the funnel, measure campaign quality, or track lead velocity from creation to qualification.',
    solution:
      'Built a 4-dashboard Power BI suite covering lead status week-over-week, lead quality scoring, lead velocity metrics, and year-over-year campaign comparison. Integrated data from CRM and marketing automation platforms, created DAX measures for dynamic WoW/YoY comparisons, and implemented drill-through pages for granular campaign-level analysis.',
    kpis: [
      '7,567 total leads tracked across all campaigns',
      '24% Good Leads vs 18% Bad Leads identification rate',
      '67% of leads remain "Not Contacted" — key bottleneck identified',
      'Average 51 days to disqualification in SMB team',
      'YoY lead volume declined from 4,368 to 3,597 (-18%)',
      '84 qualified leads in 2024 vs 208 in 2023 — 60% drop',
      '2,760 leads at priority level "5 - Lead Profile Fit"',
    ],
    insights: [
      'The "Not Contacted" rate of 67% signals a critical SDR capacity gap — nearly 2,300 leads sit untouched each week, representing significant revenue leakage.',
      'Lead quality analysis revealed 47% of leads have "Unknown" quality, suggesting incomplete enrichment or scoring models need recalibration.',
      'SMB team showed the highest velocity bottleneck with 135 uncontacted leads and an average 51 days to disqualification, indicating resource misallocation.',
      'Year-over-year analysis showed qualified leads dropped 60% while lead volume only dropped 18%, pointing to a sourcing quality issue rather than volume problem.',
      'Good lead rates peak in August (92%) and September (81%), suggesting seasonal campaign effectiveness — budget allocation should reflect this pattern.',
    ],
    tools: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'HubSpot CRM'],
    images: [
      '/images/Screenshot_2026-04-01_192701.png',
      '/images/Screenshot_2026-04-01_192831.png',
      '/images/Screenshot_2026-04-01_193013.png',
      '/images/Screenshot_2026-04-01_193228.png',
      '/images/Screenshot_2026-04-01_194807.png',
    ],
  },
  {
    id: 'enterprise-sales',
    title: 'Enterprise Sales & Revenue Intelligence Dashboard',
    category: 'powerbi',
    tagline: 'Pipeline tracking, MDF ROI monitoring, and revenue performance across $5.9B in pipeline and $1.36B in closed orders.',
    businessProblem:
      'Sales leadership needed real-time visibility into a $5.9 billion pipeline with 13,700+ opportunities across multiple partner channels. MDF (Market Development Funds) allocation of $16M lacked ROI tracking, and revenue attribution across 4,080 customers was fragmented across systems.',
    solution:
      'Developed a comprehensive Power BI reporting suite with a Main Overview dashboard for executive KPIs, a dedicated MDF/ROI analysis page with gross and net ROI tracking, and campaign-influenced revenue attribution. Implemented partner-level filtering, date-based MDF visual filters, and waterfall charts for revenue decomposition.',
    kpis: [
      '3,356 total leads → 136 MQLs → 13,703 opportunities',
      '$5.90B pipeline value with $478M won',
      '$1.36B in closed orders',
      '$16.07M MDF spend with 35.17% Net ROI',
      '$581.17M net closed orders',
      'Top 3 revenue generators: Rakesh Kumar ($0.64B), Mike O\'Rourke ($0.49B), Rajesh Rao ($0.32B)',
      'Top account: Exelon Business Services ($0.51B)',
    ],
    insights: [
      'MDF ROI peaked at 790% in January but dropped to -1% by June, indicating early-year campaign effectiveness that diminishes — reallocate H2 budgets to high-performing Q1 channels.',
      'Partner Fair Funding represents 42.26% of MDF spend ($6.79M) but needs ROI benchmarking against Web & Email Funding which shows higher per-dollar returns.',
      'The lead-to-MQL conversion rate of 4.05% (136 MQLs from 3,356 leads) suggests the top-of-funnel needs quality improvement or lead scoring refinement.',
      'Open opportunities represent $3.0B in estimated revenue for June alone — ensuring pipeline hygiene and accurate forecasting is critical.',
      'Cumulative net sales flattened at $1.36B from May onward, suggesting pipeline stagnation in H2 that needs targeted intervention.',
    ],
    tools: ['Power BI', 'DAX', 'SQL Server', 'Dynamics 365', 'Excel'],
    images: [
      '/images/Screenshot_2026-04-01_193325.png',
      '/images/Screenshot_2026-04-01_193348.png',
      '/images/Screenshot_2026-04-01_193505.png',
    ],
  },
  {
    id: 'ecommerce-analytics',
    title: 'E-Commerce & Product Analytics Suite',
    category: 'powerbi',
    tagline: 'Full-stack product performance, advertising efficiency, and profitability analytics for an Amazon FBA brand.',
    businessProblem:
      'An Amazon FBA brand (KBrands USA) selling across Patio, Lawn & Garden and Tools categories needed consolidated analytics across sales, advertising, profitability, and keyword performance. Data lived in separate Amazon Seller Central reports, ad console exports, and financial spreadsheets with no unified view.',
    solution:
      'Built a 5-dashboard Power BI suite: Product Deep Dive for individual ASIN health scoring, Weekly Sales for revenue/unit trends, Weekly PPC for advertising efficiency, Finance P&L for waterfall profitability analysis, and Keyword Performance for organic rank and market share tracking. Implemented automated health scores, break-even ACOS calculations, and WoW comparison logic.',
    kpis: [
      '$175.09K weekly revenue (+25.8% WoW)',
      '12K units sold (+14.6% WoW)',
      '15.82% conversion rate (+4.5% WoW)',
      '$139.77K gross profit (+26.2% WoW)',
      'ROAS 4.03 with 24.83% ACOS',
      '76.20% gross margin on top product (B0G44X47QL)',
      'Health Score: 75/100 with "Strong Growth" momentum',
      '$547.16K monthly revenue, $135.98K gross profit',
    ],
    insights: [
      'The top ASIN (2-Pack 28" Bendable Mount) drives 12.7% of total revenue at $22.3K/week with a healthy 31.16% ACOS — this product should receive increased ad budget allocation.',
      'Product B0G44X47QL (50x50 Cucumber Trellis) has an outstanding 76.2% gross margin but its ACOS of 38.53% is above the 2.76% break-even threshold — PPC optimization could unlock significant profit.',
      'Organic sales represent 61.53% ($107.73K) vs paid at 38.47% ($67.37K), indicating strong brand equity but room to scale paid channels efficiently.',
      'Average organic rank improved from 34.6 to 30.1 over the period, with 36.32% of keywords on page 1 — SEO efforts are paying off.',
      'The profit waterfall shows COGS (-$1.7K), Referral Fee (-$1.1K), and FBA Fee (-$1.1K) as main cost drivers, with ad spend (-$0.5K) being the most controllable lever.',
      'Rating distribution is strong at 83.18% positive, but the 5.61% 1-star rate needs monitoring for product quality issues.',
    ],
    tools: ['Power BI', 'DAX', 'Python', 'Amazon SP-API', 'Excel'],
    images: [
      '/images/Screenshot_2026-04-01_194033.png',
      '/images/Screenshot_2026-04-01_194118.png',
      '/images/Screenshot_2026-04-01_194136.png',
      '/images/Screenshot_2026-04-01_194223.png',
      '/images/Screenshot_2026-04-01_194256.png',
      '/images/Screenshot_2026-04-01_194357.png',
    ],
  },
  {
    id: 'customer-analytics',
    title: 'Customer & Account Analytics',
    category: 'powerbi',
    tagline: 'Customer segmentation, retention risk analysis, and account health monitoring across 4,216 enterprise accounts.',
    businessProblem:
      'With 4,216 customers across multiple segments (Small Business, Mid-Market, Enterprise, GAM), the account management team had no systematic way to identify at-risk accounts, track customer growth trends, or analyze geographic concentration. Account status was manually tracked, leading to delayed intervention on churning customers.',
    solution:
      'Created a 3-dashboard Power BI solution: Firmographics for customer profiling by segment, size, and geography; Account Information & Analysis for risk scoring and purchase recency tracking; and Customer Analysis with decomposition trees for drill-down from state to parent company to individual account. Implemented winback probability scoring and last-purchase date monitoring.',
    kpis: [
      '4,216 total customers (2,090 active, 378 inactive)',
      '82 new customers acquired in current year',
      '1,268 at-risk accounts (31.5% of total)',
      '1,210 lost accounts',
      '$3.54B total account sales value',
      'Top customer: T-Mobile ($82.7M)',
      'Top state: California (626 customers, 14.8%)',
    ],
    insights: [
      'The at-risk to lost account ratio increased from 908 to 1,210 between 2023 and 2024, representing a 33% jump in churn — proactive retention programs are urgently needed.',
      'Customer growth peaked at 258 total in 2023 but new acquisitions slowed to 82 in 2025, while lost customers trend suggests the base is contracting.',
      'Geographic concentration risk: California alone holds 14.8% of customers, followed by Texas (7.4%) and Washington (6.9%) — any regional downturn could significantly impact revenue.',
      'Small Business segment dominates at 2,656 accounts (63%) but Enterprise accounts (134) likely drive disproportionate revenue — segment-level LTV analysis is recommended.',
      'Comcast Cable Communications leads parent company analysis with 17 subsidiary accounts in California alone, suggesting key account management consolidation opportunity.',
      'Several high-value accounts like Seattle Housing Auth (-$21.3M) show negative sales values, indicating returns or contract disputes requiring immediate attention.',
    ],
    tools: ['Power BI', 'DAX', 'SQL Server', 'Dynamics 365', 'Power Automate'],
    images: [
      '/images/Screenshot_2026-04-01_193801.png',
      '/images/Screenshot_2026-04-01_193837.png',
      '/images/Screenshot_2026-04-01_193851.png',
    ],
  },
  {
    id: 'data-validation',
    title: 'Data Validation Pipeline',
    category: 'sql',
    tagline: 'Automated SQL-based data quality checks ensuring integrity across marketing and sales pipelines in BigQuery.',
    businessProblem:
      'Raw data ingested from CRM, marketing automation, and ERP systems contained inconsistencies: duplicate lead records, null values in critical fields, date mismatches between systems, and orphaned foreign keys. These issues caused dashboard inaccuracies and eroded stakeholder trust in reporting.',
    solution:
      'Designed and implemented a modular SQL validation pipeline in BigQuery that runs scheduled checks for completeness, uniqueness, referential integrity, and business rule compliance. Created a validation summary table that feeds a monitoring dashboard, enabling data engineering teams to catch issues before they reach production reports.',
    kpis: [
      '15 validation rules automated across 8 source tables',
      '99.2% data completeness achieved (up from 87%)',
      '3,200+ duplicate records identified and flagged monthly',
      '45-minute manual QA process reduced to 2-minute automated run',
    ],
    insights: [
      'Null rate in lead_owner field was 12%, causing unattributed pipeline in dashboards — resolved by implementing source-system default assignment rules.',
      'Duplicate detection identified 316 duplicate lead records per month (matching on email + company), preventing inflated funnel metrics.',
      'Date validation caught 45 records where created_date was after contacted_date, revealing a timezone conversion bug in the ETL pipeline.',
    ],
    tools: ['BigQuery', 'SQL', 'dbt', 'Airflow', 'Looker'],
    images: [],
    sqlExamples: [
      {
        title: 'Null & Completeness Check',
        code: `-- Check critical field completeness across lead tables
SELECT
  'leads' AS table_name,
  COUNT(*) AS total_rows,
  COUNTIF(lead_owner IS NULL) AS null_lead_owner,
  COUNTIF(email IS NULL) AS null_email,
  COUNTIF(created_date IS NULL) AS null_created_date,
  ROUND(COUNTIF(lead_owner IS NULL) / COUNT(*) * 100, 2) AS pct_null_owner,
  ROUND(COUNTIF(email IS NULL) / COUNT(*) * 100, 2) AS pct_null_email
FROM \`project.dataset.leads\`
WHERE created_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY);`,
      },
      {
        title: 'Duplicate Detection',
        code: `-- Identify duplicate leads by email + company within 7-day window
WITH ranked_leads AS (
  SELECT
    lead_id,
    email,
    company_name,
    created_date,
    ROW_NUMBER() OVER (
      PARTITION BY LOWER(email), LOWER(company_name)
      ORDER BY created_date ASC
    ) AS rn
  FROM \`project.dataset.leads\`
  WHERE created_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 30 DAY)
)
SELECT
  lead_id,
  email,
  company_name,
  created_date,
  'DUPLICATE' AS validation_flag
FROM ranked_leads
WHERE rn > 1;`,
      },
      {
        title: 'Referential Integrity Check',
        code: `-- Find orphaned opportunity records with no matching lead
SELECT
  o.opportunity_id,
  o.lead_id,
  o.account_name,
  o.estimated_revenue
FROM \`project.dataset.opportunities\` o
LEFT JOIN \`project.dataset.leads\` l
  ON o.lead_id = l.lead_id
WHERE l.lead_id IS NULL
  AND o.created_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 90 DAY)
ORDER BY o.estimated_revenue DESC;`,
      },
    ],
  },
  {
    id: 'cogs-reconciliation',
    title: 'COGS & Profit Reconciliation',
    category: 'sql',
    tagline: 'SQL transformations reconciling revenue, cost, and profit metrics across Amazon Seller Central and internal accounting.',
    businessProblem:
      'The e-commerce finance team found persistent mismatches between Amazon Seller Central reported revenue, internal COGS tracking, and the P&L statement. FBA fees, referral fees, ad spend, and reimbursements were tracked in separate exports with different granularity (order-level vs ASIN-level vs account-level), making true unit-level profitability impossible to calculate.',
    solution:
      'Built a SQL transformation layer in BigQuery that joins settlement reports, business reports, advertising cost data, and COGS tables at the ASIN-date grain. Created reconciliation queries that flag discrepancies above threshold, compute true unit economics (revenue - COGS - referral fee - FBA fee - ad spend), and generate the profit waterfall data feeding the Power BI P&L dashboard.',
    kpis: [
      '$547K monthly revenue reconciled to within 0.3% of source',
      'Unit-level profitability calculated for 180+ active ASINs',
      '$135.98K gross profit validated against 3 source systems',
      '98.7% reconciliation accuracy achieved (up from 91%)',
    ],
    insights: [
      'Reconciliation revealed $4,200/month in untracked reimbursements that were being excluded from P&L calculations, understating gross profit by 3.1%.',
      'ASIN-level COGS mapping uncovered 12 products with negative unit margins after full fee allocation — 3 were discontinued, saving $8K/month in losses.',
      'Ad spend attribution at the ASIN level showed the break-even ACOS varied from 2.76% to 45% across products, invalidating the single-threshold approach.',
    ],
    tools: ['BigQuery', 'SQL', 'Python', 'dbt', 'Power BI'],
    images: [],
    sqlExamples: [
      {
        title: 'ASIN-Level Unit Economics',
        code: `-- Calculate true unit-level profitability per ASIN per day
WITH revenue AS (
  SELECT
    asin,
    DATE(purchase_date) AS sale_date,
    SUM(item_price) AS gross_revenue,
    SUM(quantity) AS units_sold
  FROM \`project.dataset.orders\`
  WHERE purchase_date >= '2026-01-01'
  GROUP BY 1, 2
),
costs AS (
  SELECT
    asin,
    sale_date,
    SUM(cogs_amount) AS total_cogs,
    SUM(fba_fee) AS total_fba_fee,
    SUM(referral_fee) AS total_referral_fee
  FROM \`project.dataset.fee_details\`
  GROUP BY 1, 2
),
ad_spend AS (
  SELECT
    asin,
    DATE(report_date) AS sale_date,
    SUM(cost) AS total_ad_spend
  FROM \`project.dataset.advertising\`
  GROUP BY 1, 2
)
SELECT
  r.asin,
  r.sale_date,
  r.gross_revenue,
  r.units_sold,
  COALESCE(c.total_cogs, 0) AS cogs,
  COALESCE(c.total_referral_fee, 0) AS referral_fee,
  COALESCE(c.total_fba_fee, 0) AS fba_fee,
  COALESCE(a.total_ad_spend, 0) AS ad_spend,
  r.gross_revenue
    - COALESCE(c.total_cogs, 0)
    - COALESCE(c.total_referral_fee, 0)
    - COALESCE(c.total_fba_fee, 0)
    - COALESCE(a.total_ad_spend, 0) AS net_profit,
  SAFE_DIVIDE(
    r.gross_revenue - COALESCE(c.total_cogs, 0)
      - COALESCE(c.total_referral_fee, 0)
      - COALESCE(c.total_fba_fee, 0)
      - COALESCE(a.total_ad_spend, 0),
    r.units_sold
  ) AS profit_per_unit
FROM revenue r
LEFT JOIN costs c ON r.asin = c.asin AND r.sale_date = c.sale_date
LEFT JOIN ad_spend a ON r.asin = a.asin AND r.sale_date = a.sale_date;`,
      },
      {
        title: 'Revenue Reconciliation Check',
        code: `-- Reconcile revenue across settlement, business report, and orders
WITH settlement AS (
  SELECT DATE_TRUNC(posted_date, MONTH) AS month,
         SUM(amount) AS settlement_revenue
  FROM \`project.dataset.settlements\`
  WHERE type = 'Order'
  GROUP BY 1
),
business_report AS (
  SELECT DATE_TRUNC(report_date, MONTH) AS month,
         SUM(ordered_product_sales) AS br_revenue
  FROM \`project.dataset.business_reports\`
  GROUP BY 1
),
orders AS (
  SELECT DATE_TRUNC(purchase_date, MONTH) AS month,
         SUM(item_price) AS order_revenue
  FROM \`project.dataset.orders\`
  GROUP BY 1
)
SELECT
  s.month,
  s.settlement_revenue,
  b.br_revenue,
  o.order_revenue,
  ABS(s.settlement_revenue - o.order_revenue) AS discrepancy,
  ROUND(ABS(s.settlement_revenue - o.order_revenue)
    / NULLIF(s.settlement_revenue, 0) * 100, 2) AS pct_discrepancy,
  CASE
    WHEN ABS(s.settlement_revenue - o.order_revenue)
      / NULLIF(s.settlement_revenue, 0) > 0.01
    THEN 'FLAGGED'
    ELSE 'OK'
  END AS reconciliation_status
FROM settlement s
LEFT JOIN business_report b ON s.month = b.month
LEFT JOIN orders o ON s.month = o.month
ORDER BY s.month DESC;`,
      },
    ],
  },
];
