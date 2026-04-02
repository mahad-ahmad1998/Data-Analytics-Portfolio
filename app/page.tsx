'use client';
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HeroChart, SQLPlayground } from '../components/features';

// Theme context
const ThemeCtx = createContext<{ dark: boolean; toggle: () => void }>({ dark: true, toggle: () => {} });

const projects = [
  {
    id: 'marketing-funnel', title: 'Marketing Funnel & Lead Performance Analytics', category: 'powerbi',
    tagline: 'End-to-end visibility into campaign performance, lead conversion, and funnel optimization across 7,500+ leads.',
    businessProblem: 'The marketing team lacked a unified view of lead progression across campaigns. With 3,400+ leads generated weekly and multiple teams (PS, HC, ENT, SMB, GAM) operating in silos, leadership had no way to identify bottlenecks in the funnel, measure campaign quality, or track lead velocity from creation to qualification. Week-over-week trends were compiled manually in spreadsheets, causing delayed decision-making and inconsistent reporting.',
    solution: 'Built a 4-dashboard Power BI suite covering lead status week-over-week, lead quality scoring, lead velocity metrics, and year-over-year campaign comparison. Integrated data from CRM and marketing automation platforms, created DAX measures for dynamic WoW/YoY comparisons, and implemented drill-through pages for granular campaign-level analysis. Added lead priority segmentation (MQL Commitment → Lead Profile Fit) and status reason breakdowns.',
    kpis: ['7,567 total leads tracked', '24% Good vs 18% Bad leads', '67% "Not Contacted" bottleneck', '51 days avg to disqualify (SMB)', 'YoY qualified leads −60%', '2,760 leads at priority level 5'],
    insights: ['The 67% "Not Contacted" rate signals a critical SDR capacity gap — ~2,300 leads sit untouched weekly, representing significant revenue leakage.', '47% of leads have "Unknown" quality, suggesting enrichment or scoring models need recalibration.', 'SMB team showed the highest velocity bottleneck with 135 uncontacted leads and 51-day average to disqualification vs 20-day average across other teams.', 'Good lead rates peak in August (92%) and September (81%) — marketing budget allocation should be weighted toward Q3 campaigns.'],
    tools: ['Power BI', 'DAX', 'Power Query', 'SQL Server', 'HubSpot CRM'],
    images: ['Screenshot_2026-04-01_192701.png', 'Screenshot_2026-04-01_192831.png', 'Screenshot_2026-04-01_193013.png', 'Screenshot_2026-04-01_193228.png', 'Screenshot_2026-04-01_194807.png'],
    color: '#3b82f6', gradient: 'linear-gradient(135deg, #1e3a5f, #0d0d10)',
  },
  {
    id: 'enterprise-sales', title: 'Enterprise Sales & Revenue Intelligence', category: 'powerbi',
    tagline: 'Pipeline tracking, MDF ROI monitoring, and revenue performance across $5.9B pipeline and $1.36B closed orders.',
    businessProblem: 'Sales leadership needed real-time visibility into a $5.9 billion pipeline with 13,700+ opportunities across multiple partner channels. MDF (Market Development Funds) allocation of $16M lacked ROI tracking, and revenue attribution across 4,080 customers was fragmented across Dynamics 365, partner portals, and finance systems.',
    solution: 'Developed a comprehensive Power BI reporting suite with a Main Overview dashboard for executive KPIs, a dedicated MDF/ROI analysis page with both gross and net ROI tracking by quarter, campaign-influenced revenue attribution with waterfall decomposition, and partner-level drill-through filters.',
    kpis: ['$5.90B pipeline value', '$1.36B closed orders', '35.17% Net MDF ROI', '$478M won revenue', '13,703 opportunities', 'Top account: $0.51B'],
    insights: ['MDF ROI peaked at 790% in January but dropped to -1% by June — early-year campaigns are significantly more effective, H2 budgets should be reallocated.', 'Lead-to-MQL conversion rate of only 4.05% (136 MQLs from 3,356 leads) signals that top-of-funnel lead quality needs improvement.', 'Cumulative net sales flattened at $1.36B from May onward, indicating H2 pipeline stagnation requiring targeted partner enablement.'],
    tools: ['Power BI', 'DAX', 'SQL Server', 'Dynamics 365', 'Excel'],
    images: ['Screenshot_2026-04-01_193325.png', 'Screenshot_2026-04-01_193348.png', 'Screenshot_2026-04-01_193505.png'],
    color: '#8b5cf6', gradient: 'linear-gradient(135deg, #2d1b69, #0d0d10)',
  },
  {
    id: 'ecommerce-analytics', title: 'E-Commerce & Product Analytics Suite', category: 'powerbi',
    tagline: 'Full-stack product performance, advertising efficiency, and profitability analytics for an Amazon FBA brand.',
    businessProblem: 'An Amazon FBA brand (KBrands USA) selling across Patio, Lawn & Garden and Tools categories needed consolidated analytics across sales, advertising, profitability, and keyword performance. Data lived in separate Amazon Seller Central exports with no unified view of true unit-level profitability.',
    solution: 'Built 5 dashboards: Product Deep Dive for ASIN health scoring (75-point scale), Weekly Sales for revenue/unit trends with WoW comparisons, Weekly PPC for ad efficiency and ROAS, Finance P&L with profit waterfall, and Keyword Performance for organic rank and market share (SQP). Implemented automated break-even ACOS per ASIN.',
    kpis: ['$175K weekly revenue (+25.8%)', '15.82% CVR (+4.5% WoW)', 'ROAS 4.03 / ACOS 24.83%', '76.2% gross margin (top ASIN)', 'Health Score: 75/100', '$547K monthly revenue'],
    insights: ['Top ASIN drives 12.7% of total revenue at $22.3K/week with healthy 31.16% ACOS — this product should receive increased ad budget.', 'Organic sales at 61.53% indicate strong brand equity with room to scale paid channels efficiently.', 'Average organic rank improved from 34.6 to 30.1, with 36.32% of keywords on page 1 — SEO efforts paying off.', '83.18% positive reviews with 4.34 avg rating, but 5.61% 1-star rate needs product quality investigation.'],
    tools: ['Power BI', 'DAX', 'Python', 'Amazon SP-API', 'Excel'],
    images: ['Screenshot_2026-04-01_194033.png', 'Screenshot_2026-04-01_194118.png', 'Screenshot_2026-04-01_194136.png', 'Screenshot_2026-04-01_194223.png', 'Screenshot_2026-04-01_194256.png', 'Screenshot_2026-04-01_194357.png'],
    color: '#10b981', gradient: 'linear-gradient(135deg, #0f3d2e, #0d0d10)',
  },
  {
    id: 'customer-analytics', title: 'Customer & Account Analytics', category: 'powerbi',
    tagline: 'Customer segmentation, retention risk analysis, and account health monitoring across 4,216 enterprise accounts.',
    businessProblem: 'With 4,216 customers across Small Business, Mid-Market, Enterprise, and GAM segments, the account management team had no systematic way to identify at-risk accounts, track customer growth trends, or analyze geographic concentration.',
    solution: 'Created 3 dashboards: Firmographics for customer profiling by segment/geography, Account Analysis for risk scoring with winback probability and purchase recency, and Customer Analysis with interactive decomposition trees for state → parent company → subsidiary drill-down.',
    kpis: ['4,216 customers (2,090 active)', '1,268 at-risk accounts (31.5%)', '$3.54B total account sales', '82 new customers CY', 'Top: T-Mobile ($82.7M)', 'CA: 626 customers (14.8%)'],
    insights: ['At-risk accounts jumped 33% from 908 to 1,210 between 2023-2024 — proactive retention urgently needed.', 'Small Business dominates at 63% of accounts but Enterprise likely drives disproportionate revenue — segment-level LTV analysis recommended.', 'Geographic concentration risk: California holds 14.8% of all customers — regional downturns could significantly impact revenue.'],
    tools: ['Power BI', 'DAX', 'SQL Server', 'Dynamics 365', 'Power Automate'],
    images: ['Screenshot_2026-04-01_193801.png', 'Screenshot_2026-04-01_193837.png', 'Screenshot_2026-04-01_193851.png'],
    color: '#f59e0b', gradient: 'linear-gradient(135deg, #4a3310, #0d0d10)',
  },
  {
    id: 'data-validation', title: 'Data Validation & Quality Pipeline', category: 'sql',
    tagline: 'Automated SQL-based data quality framework in BigQuery — completeness, uniqueness, referential integrity, and business rule checks across 8 source tables.',
    businessProblem: 'Raw data ingested from HubSpot CRM, Dynamics 365, marketing automation tools, and ERP systems contained critical inconsistencies: 12% null rates in attribution fields, 316+ duplicate lead records per month, date mismatches between systems (created_date after contacted_date), and orphaned foreign keys where opportunities referenced deleted leads. These issues cascaded into Power BI dashboards, causing inflated funnel metrics, unattributed pipeline revenue, and eroded stakeholder trust. The manual QA process took 45 minutes per refresh and still missed edge cases.',
    solution: 'Designed a modular SQL validation pipeline in BigQuery with 15 automated checks organized into four categories: completeness (null detection with field-level thresholds), uniqueness (composite-key duplicate detection within configurable time windows), referential integrity (cross-table foreign key validation), and business rule compliance (logical date ordering, status transition validation). Each check writes results to a centralized validation_results table with severity levels (CRITICAL, WARNING, INFO). A Looker dashboard monitors trends, and Airflow DAGs trigger alerts when critical thresholds are breached. The pipeline runs before production tables are updated, acting as a quality gate.',
    kpis: ['15 validation rules across 8 tables', '99.2% completeness (from 87%)', '3,200+ duplicates flagged/month', '45-min QA → 2-min automated', '0 orphaned records in production', 'Dashboard QA tickets: 12/mo → 1/mo'],
    insights: ['12% null rate in lead_owner caused $2.1M in unattributed pipeline — resolved with source-system default assignment rules and a validation gate that blocks null records.', 'Composite-key duplicate detection (email + company + 7-day window) identified 316 duplicate leads per month inflating conversion metrics by 8.4%.', 'Date validation caught 45 records monthly where created_date was after contacted_date, revealing a UTC-to-PST timezone conversion bug in HubSpot ETL sync.', 'Referential integrity checks found 23 orphaned opportunities worth $1.8M dropped from pipeline reports due to deleted parent lead records.', 'After deployment, stakeholder NPS for reporting increased from 34 to 78 as data quality tickets dropped from 12/month to 1/month.'],
    tools: ['BigQuery', 'SQL', 'dbt', 'Airflow', 'Looker', 'Python'],
    images: [], color: '#06b6d4', gradient: 'linear-gradient(135deg, #0c3547, #0d0d10)',
    sqlExamples: [
      { title: 'Multi-Field Completeness Audit with Severity', code: "-- Comprehensive null audit with auto-classification\nSELECT\n  'leads' AS table_name,\n  COUNT(*) AS total_rows,\n  COUNTIF(lead_owner IS NULL) AS null_owner,\n  COUNTIF(email IS NULL) AS null_email,\n  COUNTIF(created_date IS NULL) AS null_created,\n  ROUND(COUNTIF(lead_owner IS NULL)\n    / COUNT(*) * 100, 2) AS pct_null_owner,\n  CASE\n    WHEN COUNTIF(lead_owner IS NULL)\n      / COUNT(*) > 0.10 THEN 'CRITICAL'\n    WHEN COUNTIF(lead_owner IS NULL)\n      / COUNT(*) > 0.05 THEN 'WARNING'\n    ELSE 'OK'\n  END AS severity\nFROM `project.dataset.leads`\nWHERE created_date >= DATE_SUB(\n  CURRENT_DATE(), INTERVAL 30 DAY);" },
      { title: 'Composite-Key Duplicate Detection', code: "-- Find duplicates by email + company within window\nWITH ranked_leads AS (\n  SELECT lead_id, email, company_name,\n    created_date, lead_source, lead_owner,\n    ROW_NUMBER() OVER (\n      PARTITION BY LOWER(TRIM(email)),\n                   LOWER(TRIM(company_name))\n      ORDER BY created_date ASC\n    ) AS rn,\n    COUNT(*) OVER (\n      PARTITION BY LOWER(TRIM(email)),\n                   LOWER(TRIM(company_name))\n    ) AS group_size\n  FROM `project.dataset.leads`\n  WHERE created_date >= DATE_SUB(\n    CURRENT_DATE(), INTERVAL 30 DAY)\n)\nSELECT lead_id, email, company_name,\n  group_size AS duplicate_count,\n  'DUPLICATE' AS validation_flag\nFROM ranked_leads\nWHERE rn > 1\nORDER BY group_size DESC;" },
      { title: 'Cross-Table Referential Integrity', code: "-- Find orphaned opportunities with revenue impact\nSELECT\n  o.opportunity_id,\n  o.lead_id AS orphaned_lead_ref,\n  o.account_name,\n  o.estimated_revenue,\n  o.stage, o.created_date,\n  'ORPHANED_RECORD' AS validation_flag,\n  'CRITICAL' AS severity\nFROM `project.dataset.opportunities` o\nLEFT JOIN `project.dataset.leads` l\n  ON o.lead_id = l.lead_id\nWHERE l.lead_id IS NULL\n  AND o.created_date >= DATE_SUB(\n    CURRENT_DATE(), INTERVAL 90 DAY)\nORDER BY o.estimated_revenue DESC;\n-- Summary: SUM(estimated_revenue) = $1.8M missing" },
      { title: 'Business Rule: Date Logic Validation', code: "-- Catch records violating logical date ordering\n-- created → contacted → qualified\nSELECT lead_id, email,\n  created_date, contacted_date, qualified_date,\n  CASE\n    WHEN contacted_date < created_date\n    THEN 'CONTACTED_BEFORE_CREATED'\n    WHEN qualified_date < contacted_date\n    THEN 'QUALIFIED_BEFORE_CONTACTED'\n    WHEN qualified_date < created_date\n    THEN 'QUALIFIED_BEFORE_CREATED'\n  END AS violation_type,\n  'WARNING' AS severity\nFROM `project.dataset.leads`\nWHERE contacted_date < created_date\n   OR qualified_date < contacted_date\n   OR qualified_date < created_date;" },
    ],
  },
  {
    id: 'cogs-reconciliation', title: 'COGS & Profit Reconciliation Engine', category: 'sql',
    tagline: 'SQL transformation layer aligning revenue, COGS, fees, and ad spend across 4 Amazon source tables into a unified ASIN-level P&L.',
    businessProblem: 'The e-commerce finance team found persistent mismatches between Amazon Seller Central reported revenue, internal COGS tracking, advertising spend reports, and the consolidated P&L statement. Four separate data sources tracked financial metrics at different granularity levels — settlement reports at transaction level, business reports at ASIN-day level, advertising at campaign-ASIN level, and COGS in a manual spreadsheet at SKU-month level. FBA fees, referral fees, and reimbursements were buried in settlement line items. The result was a $547K monthly revenue figure that never matched across systems, with discrepancies reaching 9%.',
    solution: 'Built a multi-layer SQL transformation pipeline in BigQuery. Layer 1 (Staging): clean and deduplicate each source, standardize dates and ASIN codes. Layer 2 (Transformation): aggregate settlements by ASIN-date, decompose fee line items (referral, FBA, reimbursements), map campaign-level ad spend to ASINs. Layer 3 (Reconciliation): cross-join all sources and flag discrepancies above 1% threshold. Layer 4 (Presentation): compute unit economics and generate the waterfall data feeding the Power BI Finance P&L dashboard. Added automated monthly reconciliation reports.',
    kpis: ['$547K/mo revenue reconciled (0.3%)', '180+ ASINs with unit-level P&L', '98.7% accuracy (from 91%)', '$4,200/mo untracked reimbursements', '4 source tables unified', 'Discrepancy alerts < 1%'],
    insights: ['Reconciliation uncovered $4,200/month in untracked reimbursements (damaged inventory credits, return adjustments) excluded from P&L, understating gross profit by 3.1%.', 'ASIN-level COGS mapping revealed 12 products with negative unit margins after full fee allocation — 3 discontinued, saving $8K/month.', 'Break-even ACOS varied from 2.76% to 45% across the catalog, invalidating the single 30% threshold the ad team used. Each ASIN now has its own target.', 'Settlement-to-order discrepancy was traced to a 3-day payment processing lag — once the date offset was applied, accuracy jumped from 91% to 98.7%.', 'The waterfall decomposition now auto-generates for any date range, replacing a 4-hour manual Excel process.'],
    tools: ['BigQuery', 'SQL', 'Python', 'dbt', 'Power BI'],
    images: [], color: '#ec4899', gradient: 'linear-gradient(135deg, #4a1942, #0d0d10)',
    sqlExamples: [
      { title: 'Settlement Fee Decomposition (Layer 1)', code: "-- Break settlement line items into fee categories\nWITH settlement_fees AS (\n  SELECT\n    asin,\n    DATE(posted_date) AS post_date,\n    SUM(CASE WHEN type = 'Order'\n      THEN amount ELSE 0 END) AS order_revenue,\n    SUM(CASE WHEN type = 'Refund'\n      THEN amount ELSE 0 END) AS refunds,\n    SUM(CASE WHEN type = 'FBA Inventory Fee'\n      THEN amount ELSE 0 END) AS fba_fees,\n    SUM(CASE WHEN type = 'Commission'\n      THEN amount ELSE 0 END) AS referral_fees,\n    SUM(CASE WHEN type IN (\n      'REVERSAL_REIMBURSEMENT',\n      'COMPENSATED_CLAWBACK')\n      THEN amount ELSE 0 END) AS reimbursements\n  FROM `project.dataset.settlements`\n  WHERE posted_date >= '2026-01-01'\n  GROUP BY 1, 2\n)\nSELECT *, order_revenue + refunds\n  + reimbursements AS net_revenue\nFROM settlement_fees;" },
      { title: '4-Table ASIN-Level Unit Economics (Layer 2)', code: "-- Join all 4 sources at ASIN-date grain\nWITH orders AS (\n  SELECT asin, DATE(purchase_date) AS dt,\n    SUM(item_price) AS gross_rev,\n    SUM(quantity) AS units_sold\n  FROM `project.dataset.orders`\n  WHERE purchase_date >= '2026-01-01'\n  GROUP BY 1, 2\n),\nfees AS (\n  SELECT asin, DATE(posted_date) AS dt,\n    SUM(fba_fee) AS fba_total,\n    SUM(referral_fee) AS ref_total,\n    SUM(reimbursement) AS reimb_total\n  FROM `project.dataset.fee_details`\n  GROUP BY 1, 2\n),\nads AS (\n  SELECT advertised_asin AS asin,\n    DATE(report_date) AS dt,\n    SUM(cost) AS ad_spend\n  FROM `project.dataset.advertising`\n  GROUP BY 1, 2\n),\ncogs AS (\n  SELECT asin, cost_per_unit, effective_date\n  FROM `project.dataset.cogs_master`\n)\nSELECT o.asin, o.dt, o.gross_rev, o.units_sold,\n  o.units_sold * c.cost_per_unit AS total_cogs,\n  COALESCE(f.ref_total, 0) AS referral_fees,\n  COALESCE(f.fba_total, 0) AS fba_fees,\n  COALESCE(a.ad_spend, 0) AS ad_spend,\n  -- Net Profit Waterfall\n  o.gross_rev - (o.units_sold * c.cost_per_unit)\n    - COALESCE(f.ref_total, 0)\n    - COALESCE(f.fba_total, 0)\n    + COALESCE(f.reimb_total, 0)\n    - COALESCE(a.ad_spend, 0) AS net_profit,\n  SAFE_DIVIDE(\n    o.gross_rev - (o.units_sold * c.cost_per_unit)\n    - COALESCE(f.ref_total, 0)\n    - COALESCE(f.fba_total, 0)\n    - COALESCE(a.ad_spend, 0),\n    o.units_sold\n  ) AS profit_per_unit\nFROM orders o\nLEFT JOIN fees f USING (asin, dt)\nLEFT JOIN ads a USING (asin, dt)\nLEFT JOIN cogs c ON o.asin = c.asin;" },
      { title: 'Cross-Source Reconciliation (Layer 3)', code: "-- Compare monthly totals across revenue sources\nWITH settlements AS (\n  SELECT DATE_TRUNC(posted_date, MONTH) AS mo,\n    SUM(CASE WHEN type = 'Order'\n      THEN amount ELSE 0 END) AS settle_rev\n  FROM `project.dataset.settlements`\n  GROUP BY 1\n),\nbiz_reports AS (\n  SELECT DATE_TRUNC(report_date, MONTH) AS mo,\n    SUM(ordered_product_sales) AS br_rev\n  FROM `project.dataset.business_reports`\n  GROUP BY 1\n),\norder_data AS (\n  SELECT DATE_TRUNC(purchase_date, MONTH) AS mo,\n    SUM(item_price) AS order_rev\n  FROM `project.dataset.orders` GROUP BY 1\n)\nSELECT s.mo,\n  s.settle_rev, b.br_rev, o.order_rev,\n  ABS(s.settle_rev - o.order_rev) AS gap,\n  ROUND(ABS(s.settle_rev - o.order_rev)\n    / NULLIF(s.settle_rev, 0) * 100, 2)\n    AS pct_discrepancy,\n  CASE WHEN ABS(s.settle_rev - o.order_rev)\n    / NULLIF(s.settle_rev, 0) > 0.01\n  THEN 'FLAGGED' ELSE 'RECONCILED'\n  END AS status\nFROM settlements s\nLEFT JOIN biz_reports b USING (mo)\nLEFT JOIN order_data o USING (mo)\nORDER BY s.mo DESC;" },
    ],
  },
  {
    id: 'profit-alignment', title: 'Multi-Table Profit Alignment & Reporting', category: 'sql',
    tagline: 'Aligning profit calculations across settlements, orders, business reports, and COGS tables into a single source of truth for executive reporting.',
    businessProblem: 'Finance and analytics teams were calculating profit using different source tables and arriving at different numbers. Settlements showed one revenue figure, orders showed another, business reports showed a third, and COGS was maintained separately. Each team trusted "their" table, leading to conflicting P&L reports in executive reviews. The CFO demanded a single source of truth with clear audit trails showing exactly how each number was derived.',
    solution: 'Built a comprehensive profit alignment framework in BigQuery that treats each of the 4 source tables as an independent calculation path, computes profit through each path separately, then reconciles them into a golden record. Includes: (1) source lineage table tracking which fields come from which system, (2) reconciliation matrix flagging when any two paths diverge by more than 0.5%, (3) conflict resolution layer applying business rules to select the authoritative value (settlements for revenue, COGS master for costs, ad console for ad spend), and (4) a final aligned_profit table serving as the single source of truth.',
    kpis: ['4 source tables aligned', '< 0.5% cross-table variance', '$2.3M profit restated after alignment', '100% audit trail coverage', 'Single source of truth established', 'Report prep: 4hrs → 15min'],
    insights: ['Orders table overcounted revenue by 2.7% due to including cancelled orders later reversed in settlements — the alignment framework now uses settlement-confirmed revenue as authoritative.', 'COGS table had a 45-day lag for 3 suppliers, meaning new product margins were overstated by 8-15% for their first 6 weeks. Added provisional COGS estimates from category averages.', 'Business reports double-counted multi-quantity orders (1 order of 3 units as 3 sales), inflating order count by 11% and distorting conversion rates across all dashboards.', 'After alignment, true net profit was $2.3M lower than previously reported — the corrected figure is now trusted by all teams and matches external auditor calculations.', 'Audit trail lets finance trace any P&L line item back to source records across all 4 tables within 30 seconds, replacing a 2-hour manual lookup.'],
    tools: ['BigQuery', 'SQL', 'dbt', 'Python', 'Looker', 'Power BI'],
    images: [], color: '#f97316', gradient: 'linear-gradient(135deg, #4a2810, #0d0d10)',
    sqlExamples: [
      { title: 'Multi-Path Profit Calculation', code: "-- Calculate profit via each source independently\nWITH path_settlements AS (\n  SELECT DATE_TRUNC(posted_date, MONTH) AS mo,\n    SUM(CASE WHEN type = 'Order'\n      THEN amount ELSE 0 END) AS revenue,\n    SUM(CASE WHEN type IN ('Commission',\n      'FBA Inventory Fee')\n      THEN ABS(amount) ELSE 0 END) AS fees\n  FROM `project.dataset.settlements`\n  GROUP BY 1\n),\npath_orders AS (\n  SELECT DATE_TRUNC(purchase_date, MONTH) AS mo,\n    SUM(item_price) AS revenue,\n    SUM(item_price * 0.15) AS est_ref_fee\n  FROM `project.dataset.orders`\n  WHERE order_status != 'Cancelled'\n  GROUP BY 1\n),\npath_cogs AS (\n  SELECT DATE_TRUNC(o.purchase_date, MONTH) AS mo,\n    SUM(o.quantity * c.cost_per_unit) AS total_cogs\n  FROM `project.dataset.orders` o\n  JOIN `project.dataset.cogs_master` c\n    ON o.asin = c.asin\n  WHERE o.order_status != 'Cancelled'\n  GROUP BY 1\n)\nSELECT s.mo,\n  s.revenue - s.fees - COALESCE(cg.total_cogs, 0)\n    AS profit_via_settlements,\n  o.revenue - o.est_ref_fee\n    - COALESCE(cg.total_cogs, 0)\n    AS profit_via_orders,\n  ABS((s.revenue - s.fees)\n    - (o.revenue - o.est_ref_fee))\n    AS revenue_variance,\n  CASE WHEN ABS((s.revenue - s.fees)\n    - (o.revenue - o.est_ref_fee))\n    / NULLIF(s.revenue, 0) > 0.005\n  THEN 'DIVERGENT' ELSE 'ALIGNED'\n  END AS alignment_status\nFROM path_settlements s\nLEFT JOIN path_orders o USING (mo)\nLEFT JOIN path_cogs cg USING (mo)\nORDER BY s.mo DESC;" },
      { title: 'Golden Record with Conflict Resolution', code: "-- Create single source of truth\nCREATE OR REPLACE TABLE\n  `project.dataset.aligned_profit` AS\nWITH authoritative AS (\n  SELECT asin, mo,\n    -- Revenue: settlements = authority\n    s.net_revenue AS revenue_golden,\n    'settlements' AS revenue_source,\n    -- COGS: cogs_master = authority\n    c.total_cogs AS cogs_golden,\n    'cogs_master' AS cogs_source,\n    -- Fees: settlements = authority\n    s.total_fees AS fees_golden,\n    -- Ad Spend: ad console = authority\n    a.total_ad_spend AS adspend_golden,\n    'advertising' AS adspend_source\n  FROM `project.dataset.stg_settlements` s\n  LEFT JOIN `project.dataset.stg_cogs` c\n    USING (asin, mo)\n  LEFT JOIN `project.dataset.stg_advertising` a\n    USING (asin, mo)\n)\nSELECT *,\n  revenue_golden\n    - COALESCE(cogs_golden, 0)\n    - COALESCE(fees_golden, 0)\n    - COALESCE(adspend_golden, 0)\n    AS aligned_net_profit,\n  CURRENT_TIMESTAMP() AS aligned_at,\n  'v2.1' AS alignment_version\nFROM authoritative;" },
      { title: 'Audit Trail: Source Lineage Query', code: "-- Trace any P&L line item to source records\nSELECT\n  ap.asin, ap.mo, ap.aligned_net_profit,\n  (SELECT COUNT(*)\n   FROM `project.dataset.settlements`\n   WHERE asin = ap.asin\n     AND DATE_TRUNC(posted_date, MONTH) = ap.mo\n  ) AS settlement_records,\n  (SELECT COUNT(*)\n   FROM `project.dataset.orders`\n   WHERE asin = ap.asin\n     AND DATE_TRUNC(purchase_date, MONTH) = ap.mo\n     AND order_status != 'Cancelled'\n  ) AS order_records,\n  ap.revenue_golden - o.order_revenue\n    AS settlement_vs_order_gap,\n  ap.revenue_source,\n  ap.cogs_source,\n  ap.alignment_version\nFROM `project.dataset.aligned_profit` ap\nLEFT JOIN `project.dataset.stg_orders` o\n  USING (asin, mo)\nWHERE ap.mo = '2026-02-01'\nORDER BY ABS(\n  ap.revenue_golden - o.order_revenue) DESC;" },
    ],
  },
  {
    id: 'etl-transformations', title: 'ETL Transformation & Data Modeling', category: 'sql',
    tagline: 'Staging, cleaning, and modeling raw e-commerce and CRM data in BigQuery using dbt-style layered transformations.',
    businessProblem: 'Raw data from Amazon SP-API, HubSpot, and Dynamics 365 arrived in inconsistent formats: different date formats (Unix timestamps vs ISO strings vs Excel serial numbers), inconsistent ASIN casing, currency fields stored as strings with dollar signs, and no standardized naming conventions. Every analyst spent 30-40% of their time just cleaning data before analysis. Schema changes in source systems broke downstream dashboards without warning.',
    solution: 'Implemented a 3-layer dbt-style architecture in BigQuery: Staging (stg_) tables handle source-specific cleaning — date parsing, type casting, null standardization, deduplication. Intermediate (int_) tables apply business logic — ASIN normalization, currency conversion, SCD Type 2 for COGS price history. Mart (mart_) tables serve specific use cases — mart_daily_sales for dashboards, mart_unit_economics for finance, mart_customer_360 for account management. Added schema validation tests that catch source changes early.',
    kpis: ['3-layer transformation architecture', '12 staging → 8 int → 5 mart tables', 'Analyst data prep: 40% → 5%', '0 dashboard breaks from schema drift', '100% type-safe transformations', 'Query time: 45s → 3s'],
    insights: ['Standardizing ASIN casing resolved a 4.2% undercount in product metrics where the same ASIN was treated as two different products in upper vs lowercase.', 'Currency string parsing eliminated 230+ monthly data quality tickets from finance — no more "$" symbols or parentheses-as-negatives breaking numeric calculations.', 'SCD Type 2 for COGS history revealed 18% of products had cost increases in 6 months not reflected in margin calculations — historical profit was overstated.', 'Schema drift detection caught a HubSpot API field rename 2 hours after deployment, preventing a full day of broken lead reports.', 'mart_customer_360 consolidated 6 data sources into a single customer view, cutting dashboard query time from 45 seconds to 3 seconds.'],
    tools: ['BigQuery', 'SQL', 'dbt', 'Python', 'Airflow', 'Git'],
    images: [], color: '#a855f7', gradient: 'linear-gradient(135deg, #3b1d6e, #0d0d10)',
    sqlExamples: [
      { title: 'Staging: Source Data Cleaning', code: "-- stg_orders: Handle all source-specific quirks\nSELECT\n  order_id,\n  UPPER(TRIM(asin)) AS asin,\n  -- Parse currency strings to numeric\n  CAST(REGEXP_REPLACE(\n    REGEXP_REPLACE(item_price_raw,\n      r'[\\$,]', ''),\n    r'\\((.+)\\)', r'-\\1'\n  ) AS FLOAT64) AS item_price,\n  -- Standardize dates from multiple formats\n  CASE\n    WHEN REGEXP_CONTAINS(purchase_date_raw,\n      r'^\\d{4}-\\d{2}-\\d{2}')\n    THEN PARSE_DATE('%Y-%m-%d',\n      purchase_date_raw)\n    WHEN REGEXP_CONTAINS(purchase_date_raw,\n      r'^\\d{10}')\n    THEN DATE(TIMESTAMP_SECONDS(\n      CAST(purchase_date_raw AS INT64)))\n    ELSE PARSE_DATE('%m/%d/%Y',\n      purchase_date_raw)\n  END AS purchase_date,\n  CAST(quantity AS INT64) AS quantity,\n  COALESCE(NULLIF(TRIM(order_status), ''),\n    'Unknown') AS order_status,\n  CURRENT_TIMESTAMP() AS _loaded_at,\n  'amazon_sp_api' AS _source\nFROM `project.raw.amazon_orders`\nWHERE order_id IS NOT NULL\nQUALIFY ROW_NUMBER() OVER (\n  PARTITION BY order_id\n  ORDER BY _file_date DESC) = 1;" },
      { title: 'Intermediate: SCD Type 2 for COGS', code: "-- Track cost changes over time for historical\n-- profit accuracy\nWITH changes AS (\n  SELECT asin, cost_per_unit, upload_date,\n    LAG(cost_per_unit) OVER (\n      PARTITION BY asin\n      ORDER BY upload_date\n    ) AS prev_cost\n  FROM `project.dataset.stg_cogs`\n),\nversioned AS (\n  SELECT asin, cost_per_unit,\n    upload_date AS effective_from,\n    COALESCE(\n      DATE_SUB(LEAD(upload_date) OVER (\n        PARTITION BY asin\n        ORDER BY upload_date\n      ), INTERVAL 1 DAY),\n      DATE '2099-12-31'\n    ) AS effective_to,\n    CASE\n      WHEN prev_cost IS NULL THEN 'INITIAL'\n      WHEN cost_per_unit > prev_cost\n        THEN 'INCREASE'\n      WHEN cost_per_unit < prev_cost\n        THEN 'DECREASE'\n      ELSE 'NO_CHANGE'\n    END AS change_type,\n    SAFE_DIVIDE(cost_per_unit - prev_cost,\n      prev_cost) AS pct_change\n  FROM changes\n  WHERE cost_per_unit != prev_cost\n     OR prev_cost IS NULL\n)\nSELECT * FROM versioned;" },
      { title: 'Mart: Daily Sales Fact Table', code: "-- Pre-aggregated for Power BI (< 3s query)\nSELECT\n  o.purchase_date AS sale_date,\n  o.asin, p.product_name, p.category,\n  SUM(o.item_price) AS gross_revenue,\n  SUM(o.quantity) AS units_sold,\n  COUNT(DISTINCT o.order_id) AS orders,\n  SUM(o.quantity * c.cost_per_unit) AS cogs,\n  SUM(COALESCE(f.referral_fee, 0)) AS ref_fees,\n  SUM(COALESCE(f.fba_fee, 0)) AS fba_fees,\n  SUM(COALESCE(a.cost, 0)) AS ad_spend,\n  -- Calculated\n  SUM(o.item_price)\n    - SUM(o.quantity * c.cost_per_unit)\n    - SUM(COALESCE(f.referral_fee, 0))\n    - SUM(COALESCE(f.fba_fee, 0))\n    - SUM(COALESCE(a.cost, 0))\n    AS net_profit,\n  -- WoW helper\n  LAG(SUM(o.item_price), 7) OVER (\n    PARTITION BY o.asin\n    ORDER BY o.purchase_date\n  ) AS revenue_7d_ago\nFROM `project.dataset.stg_orders` o\nLEFT JOIN `project.dataset.int_products` p\n  USING (asin)\nLEFT JOIN `project.dataset.int_cogs_history` c\n  ON o.asin = c.asin\n  AND o.purchase_date BETWEEN\n    c.effective_from AND c.effective_to\nLEFT JOIN `project.dataset.stg_fees` f\n  USING (asin, purchase_date)\nLEFT JOIN `project.dataset.stg_advertising` a\n  ON o.asin = a.advertised_asin\n  AND o.purchase_date = a.report_date\nWHERE o.order_status != 'Cancelled'\nGROUP BY 1, 2, 3, 4;" },
    ],
  },
];

// Icons
const I = {
  db: (s=20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>,
  arr: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  x: (s=20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  cl: (s=20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6"/></svg>,
  cr: (s=20) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>,
  ext: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>,
  mail: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  li: (s=18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
  code: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
  sun: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>,
  moon: (s=16) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
  play: (s=14) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="6 3 20 12 6 21 6 3"/></svg>,
};

function hl(code: string) {
  const kws = /\b(SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|ON|GROUP BY|ORDER BY|AS|WITH|AND|OR|NOT|IN|IS|NULL|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION BY|INTERVAL|DATE_SUB|DATE_TRUNC|CURRENT_DATE|CURRENT_TIMESTAMP|COUNTIF|COUNT|SUM|ROUND|ABS|SAFE_DIVIDE|NULLIF|COALESCE|DESC|ASC|HAVING|LIMIT|USING|BY|CREATE|REPLACE|TABLE|QUALIFY|ROW_NUMBER|LAG|LEAD|CAST|REGEXP_REPLACE|REGEXP_CONTAINS|PARSE_DATE|TIMESTAMP_SECONDS|FLOAT64|INT64|DATE|GREATEST|BETWEEN|DISTINCT)\b/gi;
  return code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/(--[^\n]*)/g,'<span style="color:#3f3f46;font-style:italic">$1</span>')
    .replace(/(`[^`]*`)/g,'<span style="color:#34d399">$1</span>')
    .replace(/('[^']*')/g,'<span style="color:#34d399">$1</span>')
    .replace(kws,'<span style="color:#c084fc">$1</span>')
    .replace(/\b(\d+\.?\d*)\b/g,'<span style="color:#fb923c">$1</span>');
}

function Gallery({images,onClose}:{images:string[];onClose:()=>void}) {
  const [i,setI]=useState(0);
  useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')setI(c=>(c+1)%images.length);if(e.key==='ArrowLeft')setI(c=>(c-1+images.length)%images.length);};window.addEventListener('keydown',h);return()=>window.removeEventListener('keydown',h);},[images.length,onClose]);
  return(<div className="fixed inset-0 z-50 flex items-center justify-center" style={{background:'rgba(0,0,0,0.95)'}}>
    <button onClick={onClose} className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors z-10">{I.x(28)}</button>
    <button onClick={()=>setI(c=>(c-1+images.length)%images.length)} className="absolute left-6 text-zinc-600 hover:text-white transition-colors">{I.cl(36)}</button>
    <div className="max-w-6xl w-full px-20"><img src={`/images/${images[i]}`} alt="" className="w-full rounded-2xl" style={{maxHeight:'82vh',objectFit:'contain'}}/><div className="flex justify-center gap-2 mt-4">{images.map((_,idx)=><div key={idx} className={`w-2 h-2 rounded-full transition-all ${idx===i?'bg-white w-6':'bg-zinc-700'}`}/>)}</div></div>
    <button onClick={()=>setI(c=>(c+1)%images.length)} className="absolute right-6 text-zinc-600 hover:text-white transition-colors">{I.cr(36)}</button>
  </div>);
}

function Detail({project:p,onClose}:{project:typeof projects[0];onClose:()=>void}) {
  const [gal,setGal]=useState(false);
  useEffect(()=>{document.body.style.overflow='hidden';return()=>{document.body.style.overflow=''};},[]);
  return(<>
    <div className="fixed inset-0 z-40 overflow-y-auto" style={{background:'#07070a'}}>
      <div className="sticky top-0 z-10 border-b border-zinc-800/40" style={{background:'rgba(7,7,10,0.88)',backdropFilter:'blur(20px)'}}>
        <div className="max-w-4xl mx-auto px-6 py-3.5 flex items-center justify-between">
          <button onClick={onClose} className="flex items-center gap-1.5 text-zinc-500 hover:text-white transition-colors text-sm">{I.cl(14)} Back</button>
          <div className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-widest uppercase" style={{color:p.color}}>{p.category==='powerbi'?'Power BI':'SQL / BigQuery'}</span></div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-6 pt-12 pb-20">
        <div className="mb-14">
          <h1 className="text-3xl md:text-[42px] font-bold leading-[1.1] mb-5" style={{fontFamily:"'Instrument Serif',Georgia,serif",color:'#fafafa'}}>{p.title}</h1>
          <p className="text-[15px] text-zinc-400 leading-relaxed max-w-2xl mb-6">{p.tagline}</p>
          <div className="flex flex-wrap gap-2">{p.tools.map(t=><span key={t} className="px-3 py-1.5 rounded-lg text-[11px] font-medium" style={{background:`${p.color}12`,color:p.color,border:`1px solid ${p.color}25`}}>{t}</span>)}</div>
        </div>
        {p.images.length>0&&<div className="mb-14"><div className="flex items-center gap-2 mb-4"><div className="w-5 h-px" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500">Dashboard views</span></div><div className="grid grid-cols-3 gap-2">{p.images.map((img,i)=><button key={i} onClick={()=>setGal(true)} className="group relative rounded-xl overflow-hidden border border-zinc-800/60 hover:border-zinc-600 transition-all aspect-[16/10]"><img src={`/images/${img}`} alt="" className="w-full h-full object-cover object-top"/><div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">{I.ext(20)}</div></button>)}</div></div>}
        <div className="grid md:grid-cols-2 gap-4 mb-14">
          <div className="rounded-2xl p-6 border border-zinc-800/40" style={{background:'#0d0d10'}}><div className="flex items-center gap-2 mb-4"><div className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold" style={{background:'#ef444420',color:'#ef4444'}}>!</div><span className="text-[11px] font-mono tracking-wider uppercase text-zinc-500">Problem</span></div><p className="text-[13px] text-zinc-400 leading-[1.7]">{p.businessProblem}</p></div>
          <div className="rounded-2xl p-6 border border-zinc-800/40" style={{background:'#0d0d10'}}><div className="flex items-center gap-2 mb-4"><div className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold" style={{background:'#22c55e20',color:'#22c55e'}}>✓</div><span className="text-[11px] font-mono tracking-wider uppercase text-zinc-500">Solution</span></div><p className="text-[13px] text-zinc-400 leading-[1.7]">{p.solution}</p></div>
        </div>
        <div className="mb-14"><div className="flex items-center gap-2 mb-5"><div className="w-5 h-px" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500">Key metrics</span></div><div className="grid grid-cols-2 md:grid-cols-3 gap-2">{p.kpis.map((k,i)=><div key={i} className="rounded-xl px-4 py-3.5 border border-zinc-800/30" style={{background:'#0d0d10'}}><p className="text-[13px] text-zinc-300 leading-snug">{k}</p></div>)}</div></div>
        <div className="mb-14"><div className="flex items-center gap-2 mb-5"><div className="w-5 h-px" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500">Key insights</span></div><div className="space-y-3">{p.insights.map((ins,i)=><div key={i} className="flex gap-4 rounded-xl p-5 border border-zinc-800/30" style={{background:'#0d0d10'}}><div className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-bold" style={{background:`${p.color}18`,color:p.color}}>{i+1}</div><p className="text-[13px] text-zinc-400 leading-[1.7]">{ins}</p></div>)}</div></div>
        {p.sqlExamples&&<div><div className="flex items-center gap-2 mb-5"><div className="w-5 h-px" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500">SQL implementation</span></div><div className="space-y-5">{p.sqlExamples.map((ex,i)=><div key={i}><div className="flex items-center gap-2 mb-2">{I.code()}<span className="text-[13px] font-medium text-zinc-300">{ex.title}</span></div><div className="rounded-xl overflow-hidden border border-zinc-800/40" style={{background:'#08080b'}}><pre className="p-5 overflow-x-auto text-[11px] leading-[1.75]" style={{fontFamily:"'JetBrains Mono',monospace"}}><code dangerouslySetInnerHTML={{__html:hl(ex.code)}}/></pre></div></div>)}</div></div>}
      </div>
    </div>
    {gal&&<Gallery images={p.images} onClose={()=>setGal(false)}/>}
  </>);
}


export default function Portfolio() {
  const [active,setActive]=useState<typeof projects[0]|null>(null);
  const [filter,setFilter]=useState<'all'|'powerbi'|'sql'>('all');
  const [vis,setVis]=useState(false);
  const [dark,setDark]=useState(true);
  useEffect(()=>{setVis(true);},[]);
  const filtered=filter==='all'?projects:projects.filter(p=>p.category===filter);
  const pbi=filtered.filter(p=>p.category==='powerbi');
  const sql=filtered.filter(p=>p.category==='sql');
  const bg=dark?'#07070a':'#f8f8fa';const cardBg=dark?'#0d0d10':'#ffffff';const borderCol=dark?'rgba(39,39,42,0.3)':'rgba(0,0,0,0.08)';const textP=dark?'#fafafa':'#09090b';const textM=dark?'#52525b':'#a1a1aa';const textD=dark?'#3f3f46':'#d4d4d8';const tagBg=dark?'#151518':'#f0f0f2';const textS=dark?'#a1a1aa':'#52525b';const navBg=dark?'rgba(7,7,10,0.82)':'rgba(248,248,250,0.82)';const btnBg=dark?'#fff':'#09090b';const btnTx=dark?'#09090b':'#fff';
  if(active) return <Detail project={active} onClose={()=>setActive(null)}/>;
  return(
    <div style={{fontFamily:"'DM Sans',sans-serif",background:bg,color:dark?'#e4e4e7':'#27272a',minHeight:'100vh',transition:'background 0.3s,color 0.3s'}}>
      <nav className="fixed top-0 w-full z-30" style={{background:navBg,backdropFilter:'blur(20px)',borderBottom:`1px solid ${borderCol}`}}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-bold tracking-tight" style={{fontFamily:"'Instrument Serif',Georgia,serif",color:textP}}>Mahad Ahmad<span className="text-blue-500">.</span></span>
          <div className="flex items-center gap-6 text-[13px]" style={{color:textM}}>
            <a href="#projects" className="hover:opacity-100 opacity-70 transition-opacity">Projects</a>
            <a href="#playground" className="hover:opacity-100 opacity-70 transition-opacity">SQL Lab</a>
            <a href="#about" className="hover:opacity-100 opacity-70 transition-opacity">About</a>
            <a href="#contact" className="hover:opacity-100 opacity-70 transition-opacity">Contact</a>
            <button onClick={()=>setDark(d=>!d)} className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:opacity-80" style={{background:dark?'#18181b':'#e4e4e7',color:textS}} aria-label="Toggle theme">{dark?I.sun():I.moon()}</button>
            <a href="https://www.linkedin.com/in/mahad-ahmad-a461ba14b/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 opacity-70 transition-opacity">{I.li(15)}</a>
          </div>
        </div>
      </nav>

      <section className="pt-36 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-[0.04]" style={{background:'radial-gradient(ellipse,#3b82f6,transparent 70%)'}}/>
        <div className="max-w-6xl mx-auto relative">
          <div className="flex items-start justify-between gap-8">
            <div className={`flex-1 transition-all duration-1000 ${vis?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6" style={{background:cardBg,border:`1px solid ${borderCol}`}}><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"/><span className="text-[11px]" style={{color:textM}}>Available for opportunities</span></div>
              <h1 className="text-5xl md:text-[72px] font-bold leading-[1.02] mb-6" style={{fontFamily:"'Instrument Serif',Georgia,serif"}}><span style={{color:textP}}>Turning data into</span><br/><span style={{background:'linear-gradient(135deg,#60a5fa 0%,#a78bfa 50%,#c084fc 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>business decisions</span></h1>
              <p className="text-[17px] max-w-lg leading-relaxed mb-10" style={{color:textM}}>Power BI dashboards, SQL pipelines in BigQuery, and end-to-end analytics across marketing, sales, e-commerce, and customer intelligence.</p>
              <div className="flex items-center gap-3">
                <a href="#projects" className="group px-6 py-3 rounded-xl text-[13px] font-medium transition-colors inline-flex items-center gap-2" style={{background:btnBg,color:btnTx}}>View Projects <span className="group-hover:translate-x-0.5 transition-transform">{I.arr()}</span></a>
                <a href="mailto:ahmadmahad8@gmail.com" className="px-6 py-3 rounded-xl text-[13px] font-medium transition-colors" style={{border:`1px solid ${borderCol}`,color:textM}}>Get in Touch</a>
              </div>
            </div>
            <div className={`hidden md:block transition-all duration-1000 delay-300 ${vis?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`} style={{color:dark?'#e4e4e7':'#27272a'}}>
              <HeroChart />
            </div>
          </div>
          <div className={`grid grid-cols-4 gap-px mt-20 rounded-2xl overflow-hidden transition-all duration-1000 delay-500 ${vis?'opacity-100 translate-y-0':'opacity-0 translate-y-8'}`} style={{background:dark?'#18181b':'#e4e4e7',border:`1px solid ${borderCol}`}}>
            {[{v:'8',l:'Analytics Projects'},{v:'15+',l:'Power BI Dashboards'},{v:'$5.9B',l:'Pipeline Analyzed'},{v:'25+',l:'SQL Pipelines Built'}].map((s,i)=><div key={i} className="p-6" style={{background:cardBg}}><p className="text-[26px] font-bold mb-0.5" style={{color:textP}}>{s.v}</p><p className="text-[12px]" style={{color:textD}}>{s.l}</p></div>)}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div><p className="text-[10px] font-mono tracking-widest uppercase mb-2" style={{color:textD}}>Portfolio</p><h2 className="text-3xl md:text-4xl font-bold" style={{fontFamily:"'Instrument Serif',Georgia,serif",color:textP}}>Featured Projects</h2></div>
            <div className="flex gap-1 p-1 rounded-xl" style={{background:cardBg,border:`1px solid ${borderCol}`}}>
              {(['all','powerbi','sql'] as const).map(f=><button key={f} onClick={()=>setFilter(f)} className="px-4 py-1.5 rounded-lg text-[11px] font-medium transition-all" style={filter===f?{background:btnBg,color:btnTx}:{color:textM}}>{f==='all'?'All':f==='powerbi'?'Power BI':'SQL / BigQuery'}</button>)}
            </div>
          </div>
          {pbi.length>0&&filter!=='sql'&&<>{filter==='all'&&<p className="text-[10px] font-mono tracking-widest uppercase mb-4 mt-4" style={{color:textD}}>Power BI Dashboards</p>}<div className="grid md:grid-cols-2 gap-4 mb-8">{pbi.map(p=><button key={p.id} onClick={()=>setActive(p)} className="group text-left rounded-2xl overflow-hidden transition-all duration-300 hover:translate-y-[-2px]" style={{background:cardBg,border:`1px solid ${borderCol}`}}><div className="relative h-44 overflow-hidden"><div className="absolute inset-0" style={{background:p.gradient,opacity:0.6}}/><img src={`/images/${p.images[0]}`} alt={p.title} className="w-full h-full object-cover object-top mix-blend-luminosity opacity-60 group-hover:opacity-80 transition-all duration-500 group-hover:scale-105"/><div className="absolute inset-0" style={{background:`linear-gradient(to top,${cardBg} 5%,transparent 70%)`}}/><div className="absolute bottom-4 left-5 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-wider uppercase" style={{color:p.color}}>Power BI</span></div></div><div className="p-5"><h3 className="text-[15px] font-semibold mb-2 leading-snug" style={{color:textP}}>{p.title}</h3><p className="text-[12px] leading-relaxed mb-4 line-clamp-2" style={{color:textD}}>{p.tagline}</p><div className="flex flex-wrap gap-1.5">{p.tools.slice(0,4).map(t=><span key={t} className="px-2 py-1 rounded-md text-[10px]" style={{background:tagBg,color:textM}}>{t}</span>)}</div></div></button>)}</div></>}
          {sql.length>0&&filter!=='powerbi'&&<>{filter==='all'&&<p className="text-[10px] font-mono tracking-widest uppercase mb-4 mt-6" style={{color:textD}}>SQL / BigQuery Pipelines</p>}<div className="grid md:grid-cols-2 gap-4">{sql.map(p=><button key={p.id} onClick={()=>setActive(p)} className="group text-left rounded-2xl overflow-hidden transition-all duration-300 hover:translate-y-[-2px]" style={{background:cardBg,border:`1px solid ${borderCol}`}}><div className="h-36 flex items-center justify-center relative" style={{background:p.gradient}}><div className="transition-colors" style={{color:textD}}>{I.db(44)}</div><div className="absolute bottom-4 left-5 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full" style={{background:p.color}}/><span className="text-[10px] font-mono tracking-wider uppercase" style={{color:p.color}}>BigQuery</span></div></div><div className="p-5"><h3 className="text-[15px] font-semibold mb-2 leading-snug" style={{color:textP}}>{p.title}</h3><p className="text-[12px] leading-relaxed mb-4 line-clamp-2" style={{color:textD}}>{p.tagline}</p><div className="flex flex-wrap gap-1.5">{p.tools.slice(0,4).map(t=><span key={t} className="px-2 py-1 rounded-md text-[10px]" style={{background:tagBg,color:textM}}>{t}</span>)}</div></div></button>)}</div></>}
        </div>
      </section>

      <section id="playground" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[10px] font-mono tracking-widest uppercase mb-2" style={{color:textD}}>Interactive</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{fontFamily:"'Instrument Serif',Georgia,serif",color:textP}}>SQL Playground</h2>
            <p className="text-[14px] max-w-md mx-auto" style={{color:textM}}>Explore sample queries from my BigQuery projects — click the tabs to switch, then hit run to see results.</p>
          </div>
          <SQLPlayground />
        </div>
      </section>

      <section id="about" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-16">
            <div className="md:col-span-3">
              <p className="text-[10px] font-mono tracking-widest uppercase mb-2" style={{color:textD}}>About</p>
              <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{fontFamily:"'Instrument Serif',Georgia,serif",color:textP}}>Building analytics that<br/>move the needle</h2>
              <div className="space-y-4 text-[14px] leading-[1.7]" style={{color:textM}}>
                <p>I'm Mahad Ahmad — a senior data analyst with deep expertise in building enterprise-grade BI solutions that bridge the gap between raw data and strategic decisions. My work spans marketing analytics, sales intelligence, e-commerce optimization, and customer lifecycle management.</p>
                <p>I specialize in Power BI dashboard development with complex DAX measures, SQL-based data pipelines in BigQuery with dbt-style layered architecture, and end-to-end analytics solutions that reduce manual reporting while surfacing insights that drive real business outcomes.</p>
                <p>Every project starts with a business question, not a dataset. I work closely with stakeholders to understand what decisions they need to make, then engineer the analytics layer — from raw data ingestion through validation, transformation, and visualization.</p>
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-[10px] font-mono tracking-widest uppercase mb-5" style={{color:textD}}>Technical skills</p>
              <div className="space-y-3">
                {[{c:'Visualization',s:['Power BI','DAX','Power Query','Looker','Tableau']},{c:'Data Engineering',s:['SQL','BigQuery','dbt','Airflow','Python']},{c:'Cloud & CRM',s:['Azure','GCP','Dynamics 365','HubSpot','Salesforce']},{c:'Domains',s:['Marketing Analytics','Sales Intelligence','E-Commerce','Financial Modeling']}].map(g=><div key={g.c} className="rounded-xl p-4" style={{background:cardBg,border:`1px solid ${borderCol}`}}><p className="text-[10px] font-mono mb-2.5" style={{color:textD}}>{g.c}</p><div className="flex flex-wrap gap-1.5">{g.s.map(s=><span key={s} className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium" style={{background:tagBg,color:textS}}>{s}</span>)}</div></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-[10px] font-mono tracking-widest uppercase mb-2" style={{color:textD}}>Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{fontFamily:"'Instrument Serif',Georgia,serif",color:textP}}>Let's work together</h2>
          <p className="text-[14px] mb-10 leading-relaxed" style={{color:textM}}>Open to full-time roles, freelance projects, and consulting engagements in data analytics and business intelligence.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a href="mailto:ahmadmahad8@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[13px] font-medium transition-colors" style={{background:btnBg,color:btnTx}}>{I.mail()} ahmadmahad8@gmail.com</a>
            <a href="https://www.linkedin.com/in/mahad-ahmad-a461ba14b/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors" style={{border:`1px solid ${borderCol}`,color:textM}}>{I.li()}</a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6" style={{borderTop:`1px solid ${borderCol}`}}>
        <div className="max-w-6xl mx-auto flex items-center justify-between text-[11px]" style={{color:textD}}>
          <p>© 2026 Mahad Ahmad</p>
          <p>Built with Next.js & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
