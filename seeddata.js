import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import {
  Categories,
  CourseDetails,
  Courses,
  Lessons,
  Modules,
  Quizzes,
  Reviews,
  UserDetails,
  UserRoles,
  Users,
} from "./src/models/schemaModal.js";

const exactCategories = [
  "Data Science & Analytics",
  "AI/ML Engineering",
  "Digital Marketing With AI",
  "Banking & Finance",
  "The Marketing Garage",
  "Software Development Courses",
  "DSA Courses",
];

const courseSeed = [
  ["Data Science & Analytics", "Data Analytics with Excel, SQL & Power BI", "data-analytics-excel-sql-power-bi", "beginner", "Live + Recorded", 5999, "Learn data cleaning, SQL querying, dashboard design, and business reporting through practical analytics projects.", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85", ["Analytics Foundations", "Excel for Data", "SQL Queries", "Power BI Dashboards", "Business Case Studies", "Analytics Capstone"]],
  ["Data Science & Analytics", "Python for Data Science", "python-for-data-science", "intermediate", "Live Interactive", 8999, "Build Python data workflows for EDA, visualization, statistics, machine learning, and portfolio-ready reports.", "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=85", ["Python Data Foundations", "NumPy and Pandas", "Visualization", "Statistics", "Machine Learning Basics", "Data Science Project"]],
  ["AI/ML Engineering", "Applied AI & Machine Learning", "applied-ai-machine-learning", "intermediate", "Live + Recorded", 11999, "Train, evaluate, and deploy practical machine learning systems with scikit-learn, Python, and MLOps fundamentals.", "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85", ["ML Foundations", "Feature Engineering", "Model Training", "Evaluation", "Deployment", "Production ML Project"]],
  ["AI/ML Engineering", "Generative AI Application Engineering", "generative-ai-app-engineering", "advanced", "Live Interactive", 13999, "Create production-minded AI applications using LLM APIs, RAG pipelines, prompt patterns, agents, and safety checks.", "https://images.unsplash.com/photo-1676299081847-7d18d0b3c1c7?auto=format&fit=crop&w=1200&q=85", ["LLM Fundamentals", "Prompt Engineering", "RAG Pipelines", "AI Agents", "Evaluation and Safety", "Generative AI Capstone"]],
  ["Digital Marketing With AI", "AI-Powered Digital Marketing", "ai-powered-digital-marketing", "beginner", "Live + Recorded", 4999, "Plan SEO, content, social media, and paid campaigns with responsible AI workflows and clear performance measurement.", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85", ["Marketing Fundamentals", "AI for Research", "SEO Strategy", "Social Campaigns", "Performance Ads", "Campaign Analytics"]],
  ["Digital Marketing With AI", "Social Media Growth & Content AI", "social-media-growth-content-ai", "beginner", "Live Interactive", 4499, "Build audience-first content systems, short-form campaigns, creator workflows, and AI-assisted reporting.", "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1200&q=85", ["Audience Research", "Content Strategy", "Short-Form Content", "AI Creative Workflow", "Community Growth", "Growth Project"]],
  ["Banking & Finance", "Banking Operations & Compliance", "banking-operations-compliance", "beginner", "Live + Recorded", 6999, "Understand retail banking operations, customer service, KYC, AML, risk controls, and regulatory processes.", "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85", ["Indian Banking Landscape", "Accounts and Payments", "KYC and AML", "Risk and Compliance", "Customer Operations", "Banking Simulation"]],
  ["Banking & Finance", "Financial Analysis & Wealth Planning", "financial-analysis-wealth-planning", "intermediate", "Live Interactive", 7999, "Analyze financial statements, investments, mutual funds, insurance, taxes, and goal-based wealth plans.", "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=85", ["Personal Finance", "Financial Statements", "Investment Products", "Tax Planning", "Risk Profiling", "Client Plan Project"]],
  ["The Marketing Garage", "Brand Building Bootcamp", "brand-building-bootcamp", "beginner", "Live + Recorded", 3999, "Create memorable brands through positioning, identity systems, storytelling, launch strategy, and audience research.", "https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&q=85", ["Brand Strategy", "Positioning", "Visual Identity", "Brand Storytelling", "Launch Planning", "Brand Project"]],
  ["The Marketing Garage", "Performance Marketing Garage", "performance-marketing-garage", "intermediate", "Live Interactive", 6499, "Execute measurable paid media campaigns across funnels, audiences, creative testing, attribution, and optimization.", "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=1200&q=85", ["Performance Funnel", "Tracking Setup", "Audience Strategy", "Creative Testing", "Campaign Optimization", "Media Plan Project"]],
  ["Software Development Courses", "Frontend Development", "frontend-development", "beginner", "Live + Recorded", 4999, "Build accessible, responsive interfaces with HTML, CSS, JavaScript, React, and deployment-focused project work.", "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85", ["HTML and Accessibility", "Modern CSS", "JavaScript", "React Foundations", "Responsive Projects", "Frontend Deployment"]],
  ["Software Development Courses", "Backend Development", "backend-development", "intermediate", "Live + Recorded", 5999, "Create secure REST APIs and server systems using Node.js, Express, MongoDB, authentication, testing, and deployment.", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85", ["Node.js", "Express APIs", "Data Modeling", "Authentication", "Testing and Security", "Backend Deployment"]],
  ["Software Development Courses", "Full Stack Development", "full-stack-development", "intermediate", "Live Interactive", 12999, "Ship complete MERN applications from responsive UI and APIs to database design, testing, deployment, and career interviews.", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85", ["Full Stack Foundations", "React Frontend", "Express Backend", "MongoDB Data", "Testing and DevOps", "Capstone and Interview Prep"]],
  ["DSA Courses", "DSA Fundamentals in Python", "dsa-fundamentals-python", "beginner", "Live + Recorded", 5499, "Master arrays, strings, recursion, sorting, searching, trees, graphs, and coding interview problem-solving patterns.", "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85", ["Complexity Analysis", "Arrays and Strings", "Recursion", "Sorting and Searching", "Trees and Graphs", "Interview Patterns"]],
  ["DSA Courses", "Competitive Programming Foundations", "competitive-programming-foundations", "advanced", "Live Interactive", 7499, "Improve contest performance with graph algorithms, dynamic programming, greedy strategies, and optimized implementations.", "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85", ["C++ Essentials", "Greedy Algorithms", "Dynamic Programming", "Advanced Graphs", "Number Theory", "Contest Practice"]],
];

const deepSyllabi = {
  "data-analytics-excel-sql-power-bi": [
    ["Introduction & Analytics Environment", "Set up Excel, SQL, Power BI, data sources, and an analytics workspace; understand metrics, KPIs, dimensions, facts, and the BI delivery workflow.", "Hands-on: build a clean project workspace and document a business brief."],
    ["Excel Data Preparation", "Use tables, XLOOKUP, INDEX/MATCH, Power Query, validation, duplicates, missing values, text functions, and advanced formulas for reliable reporting.", "Mini-project: clean and standardize a messy sales workbook."],
    ["SQL Foundations & Filtering", "Write SELECT queries using WHERE, aliases, CASE, grouping, HAVING, data types, and SQL constraints across PostgreSQL/MySQL-compatible environments.", "Hands-on: answer ten operational questions from a sales database."],
    ["SQL Joins & Subqueries", "Master inner, left, right and full joins, multi-table relationships, correlated subqueries, CTEs, views, and query debugging.", "Mini-project: create a customer and revenue join model."],
    ["SQL Window Functions", "Apply ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, running totals, partitions, and moving averages for analytical reporting.", "Hands-on: rank products and calculate monthly growth."],
    ["Power BI Data Modeling", "Build star schemas, relationships, calculated columns, measures with DAX, date tables, and reusable semantic models.", "Hands-on: create a retail dimensional model."],
    ["Power BI Visualization", "Design KPI cards, matrix reports, slicers, drill-through, bookmarks, tooltips, and accessible interactive dashboards.", "Mini-project: publish a sales and profit dashboard."],
    ["Advanced Excel Pivot Analytics", "Create PivotTables, slicers, calculated fields, what-if analysis, conditional formatting, charts, and executive summaries.", "Hands-on: prepare a monthly management workbook."],
    ["Statistics for Business", "Study descriptive statistics, distributions, confidence intervals, correlation, probability, and practical interpretation of uncertainty.", "Mini-project: diagnose a sales variance using statistical evidence."],
    ["Hypothesis Testing", "Use t-tests, chi-square tests, ANOVA, A/B test fundamentals, effect size, and p-value pitfalls for decision making.", "Hands-on: test a marketing experiment and present the conclusion."],
    ["Data Storytelling & Presentation", "Translate analytical findings into audience-focused narratives, decision slides, visual hierarchy, annotations, and recommendations.", "Hands-on: present a one-page executive report."],
    ["End-to-End Analytics Capstone", "Combine SQL extraction, Excel/Python preparation, Power BI modeling, dashboard design, KPI tracking, and stakeholder review.", "Capstone: deliver a business analytics solution with interview-ready documentation."],
  ],
  "python-for-data-science": [
    ["Python & Environment Setup", "Configure VS Code, Jupyter, virtual environments, Git, package management, Python syntax, collections, functions, and debugging.", "Hands-on: create a reproducible notebook workspace."],
    ["NumPy Foundations", "Work with arrays, broadcasting, vectorization, indexing, reshaping, linear algebra operations, random data, and performance profiling.", "Mini-project: vectorize numerical calculations."],
    ["Pandas Data Structures", "Use Series, DataFrames, indexes, filtering, sorting, merging, joins, concatenation, grouping, and pivot operations.", "Hands-on: transform a multi-table dataset."],
    ["Data Cleaning & Wrangling", "Handle missing values, duplicates, datatypes, outliers, categorical encoding, text parsing, datetime features, and validation rules.", "Mini-project: build a reusable cleaning pipeline."],
    ["SQL for Python Analytics", "Connect Python with SQL databases, parameterized queries, joins, window functions, and export of clean analytical tables.", "Hands-on: analyze data directly from PostgreSQL or SQLite."],
    ["Exploratory Data Analysis", "Profile distributions, correlations, segments, trends, assumptions, missingness, and anomalies using reproducible notebooks.", "Mini-project: deliver an EDA findings report."],
    ["Data Visualization", "Create Matplotlib and Seaborn charts for comparison, distribution, relationship and time-series analysis with accessible styling.", "Hands-on: produce a publication-ready insight dashboard."],
    ["Statistics & Probability", "Cover probability distributions, sampling, confidence intervals, hypothesis tests, correlation, and regression assumptions.", "Mini-project: test a real business hypothesis."],
    ["Machine Learning Workflow", "Build train/test splits, preprocessing pipelines, baselines, scikit-learn estimators, cross-validation, and model evaluation.", "Hands-on: train and compare supervised models."],
    ["Feature Engineering", "Create numeric, categorical, temporal and text features; prevent leakage; encode variables; select features; and use pipelines.", "Mini-project: improve model performance with engineered features."],
    ["Reporting & Automation", "Automate reports with notebooks, scripts, scheduling, logging, exports, and concise stakeholder communication.", "Hands-on: generate a scheduled KPI report."],
    ["Data Science Capstone", "Complete an end-to-end data science project from business problem and SQL extraction to model, visual report, deployment concept, and interview narrative.", "Capstone: publish a GitHub-ready portfolio case study."],
  ],
  "applied-ai-machine-learning": [
    ["ML Foundations & Environment", "Set up Python, VS Code/Jupyter, NumPy, Pandas, scikit-learn, Git, virtual environments and the complete experiment workflow.", "Hands-on: create a tracked classification baseline."],
    ["Math for Machine Learning", "Review linear algebra, vectors, matrices, gradients, probability distributions, loss functions and statistical reasoning.", "Mini-project: implement matrix operations and gradient descent numerically."],
    ["Data Pipelines & Feature Engineering", "Build leakage-safe preprocessing, scaling, encoding, imputation, transformation, feature selection and reusable pipelines.", "Hands-on: automate a full preprocessing pipeline."],
    ["Regression Models", "Implement linear, regularized, polynomial and robust regression; interpret coefficients and diagnose residuals.", "Mini-project: predict demand and explain model drivers."],
    ["Classification & Ensemble Methods", "Train logistic regression, trees, random forests, gradient boosting and XGBoost with appropriate metrics.", "Hands-on: compare classifiers on an imbalanced problem."],
    ["Model Evaluation & Tuning", "Use cross-validation, precision/recall, ROC-AUC, PR-AUC, confusion matrices, calibration and hyperparameter tuning.", "Mini-project: tune a production candidate model."],
    ["Unsupervised Learning", "Apply clustering, PCA, t-SNE/UMAP concepts, anomaly detection, silhouette analysis and customer segmentation.", "Hands-on: discover meaningful customer segments."],
    ["Deep Learning Foundations", "Understand tensors, neural layers, activations, backpropagation, optimization, regularization and PyTorch/TensorFlow workflows.", "Mini-project: train an image or tabular neural network."],
    ["Natural Language Processing", "Cover tokenization, embeddings, TF-IDF, text classification, transformers and prompt-ready representations.", "Hands-on: build a text classification service."],
    ["MLOps & Experiment Tracking", "Track experiments, versions, datasets and model metrics using MLflow-style workflows, logging and reproducible artifacts.", "Hands-on: register and compare multiple model runs."],
    ["Deployment & Monitoring", "Serve models with FastAPI, Docker, REST validation, model artifacts, request logging, drift concepts and rollback planning.", "Mini-project: containerize an inference API."],
    ["Ethics, Security & AI Capstone", "Address bias, privacy, explainability, model security, abuse prevention and business impact before an end-to-end capstone.", "Capstone: deploy a monitored ML system and present an interview case study."],
  ],
  "generative-ai-app-engineering": [
    ["Generative AI Foundations", "Understand LLM architectures, tokens, embeddings, context windows, model families, APIs, pricing and responsible limitations.", "Hands-on: inspect token usage and build a simple completion workflow."],
    ["Prompt Engineering", "Apply system/developer prompts, few-shot examples, schemas, chain-of-thought alternatives, role constraints and prompt testing.", "Mini-project: create a reusable prompt template library."],
    ["Python LLM Integration", "Connect OpenAI-compatible APIs, handle authentication, streaming, retries, rate limits, structured outputs and tool calls.", "Hands-on: build a typed JSON assistant."],
    ["Embeddings & Vector Search", "Generate embeddings, choose vector databases, perform similarity search, chunk documents and evaluate retrieval quality.", "Mini-project: search a custom knowledge base semantically."],
    ["RAG Pipeline Engineering", "Design ingestion, parsing, chunking, retrieval, reranking, context assembly, grounding, citations and query transformation.", "Hands-on: build a production-minded RAG pipeline."],
    ["AI Agents & Tools", "Implement tool calling, planning, memory, guardrails, human approval, state, evaluation and orchestration patterns.", "Mini-project: create an agent that queries a CRM/API."],
    ["Frameworks & Application Architecture", "Use LangChain/LlamaIndex-style abstractions, FastAPI, queues, caching and modular service boundaries where appropriate.", "Hands-on: refactor a prototype into maintainable services."],
    ["Evaluation & Observability", "Measure groundedness, hallucination, relevance, latency, cost, traces, feedback loops, golden datasets and regression tests.", "Mini-project: build an LLM evaluation harness."],
    ["Safety, Security & Governance", "Address prompt injection, data leakage, content controls, permissions, PII, audit logs, approvals and provider policies.", "Hands-on: red-team a retrieval agent and add mitigations."],
    ["Deployment & Scaling", "Deploy with Docker and FastAPI, manage secrets, autoscaling, caching, rate limits, fallbacks and model routing.", "Mini-project: containerize and load-test an AI application."],
    ["Productization & UX", "Design transparent AI interfaces, streaming states, citations, feedback, fallback experiences and usage metrics.", "Hands-on: deliver a usable chat or copilot interface."],
    ["Generative AI Capstone", "Create a complete grounded AI application with RAG, tools, evaluation, security, deployment, cost controls and portfolio documentation.", "Capstone: present architecture, demo, metrics and interview trade-offs."],
  ],
  "ai-powered-digital-marketing": [
    ["Marketing Fundamentals & Funnel Strategy", "Learn buyer personas, market positioning, funnel stages, customer journey, brand trust and measurable campaign objectives.", "Hands-on: build a funnel map for a real product."],
    ["AI Audience & Keyword Research", "Use AI-assisted interview synthesis, competitor research, search intent, audience clustering and keyword grouping with human validation.", "Hands-on: create personas and a validated content brief."],
    ["SEO Foundations & Technical SEO", "Study crawling, indexing, Core Web Vitals, structured data, internal links, metadata, sitemaps and technical audit tools.", "Hands-on: complete a technical site audit."],
    ["On-Page & AI Content Optimization", "Optimize titles, headings, search intent, topical depth, internal links, images and E-E-A-T with responsible AI copy workflows.", "Mini-project: rewrite and score a landing page."],
    ["Off-Page SEO & Authority", "Plan link outreach, digital PR, citations, brand mentions and content partnerships while avoiding manipulative tactics.", "Hands-on: create a safe link-building campaign."],
    ["Content Marketing Systems", "Build editorial calendars, long-form pillars, short-form repurposing, AI-assisted drafts, fact checks and brand voice guidelines.", "Mini-project: publish a four-week content system."],
    ["Social Media Growth", "Use platform-native hooks, reels, community engagement, posting analysis and creator workflows across Instagram, YouTube and LinkedIn.", "Hands-on: launch a 30-day organic growth sprint."],
    ["Meta Ads Campaigns", "Configure Meta campaigns, audiences, placements, creative testing, pixel/CAPI concepts, optimization events and ad delivery reporting.", "Hands-on: prepare a complete Meta Ads campaign."],
    ["Google Ads & Search Intent", "Create search, display and YouTube campaigns with keyword match types, ad extensions, bidding, quality score and conversion tracking.", "Hands-on: structure a high-intent search campaign."],
    ["Email, WhatsApp & Automation", "Build consent-led sequences, segmentation, lifecycle journeys, abandoned-cart flows, WhatsApp campaigns and automated reporting.", "Hands-on: create a lead nurture workflow."],
    ["CRO & Analytics", "Design landing pages, A/B tests, GA4 events, attribution, dashboards and experimentation hypotheses to improve conversion.", "Hands-on: analyze funnel drop-offs and propose tests."],
    ["Agency Pitch & Marketing Capstone", "Plan a launch campaign, media budget, creative strategy, reporting, ROI narrative, client pitch and post-launch optimization.", "Capstone: deliver a campaign plan and 30-day execution dashboard."],
  ],
  "social-media-growth-content-ai": [
    ["Content Strategy & Positioning", "Define audience, positioning, channels, content pillars, brand voice and measurable growth goals.", "Hands-on: create a one-page content strategy."],
    ["Audience Research with AI", "Combine surveys, comments, search trends and AI clustering to identify pain points and repeatable content opportunities.", "Hands-on: build a validated audience insight board."],
    ["Short-Form Storytelling", "Apply hook, tension, payoff and call-to-action structures to reels, shorts and LinkedIn video.", "Mini-project: produce a three-hook storyboard."],
    ["AI Creative Workflow", "Use AI for ideation, scripts, captions, translations and repurposing with fact checks, rights awareness and human editing.", "Hands-on: create a compliant AI-assisted production batch."],
    ["Visual Hooks & Editing", "Plan thumbnails, jump cuts, motion, subtitles, pacing, contrast and platform-safe aspect ratios.", "Mini-project: edit a 30-second engagement video."],
    ["Content Calendar & Distribution", "Build a weekly system, scheduling rules, cross-platform adaptations and reusable asset libraries.", "Hands-on: schedule a 30-day content calendar."],
    ["Community Growth", "Improve response strategy, comments, DMs, UGC, polls, live sessions and community-led content loops.", "Hands-on: design a weekly engagement playbook."],
    ["Influencer & Creator Partnerships", "Choose creators, negotiate briefs, usage rights, deliverables, disclosures and campaign tracking.", "Mini-project: prepare a creator collaboration brief."],
    ["Social Analytics & Attribution", "Measure reach, watch time, saves, engagement, clicks, assists and conversions with platform and GA4 reports.", "Hands-on: diagnose a low-growth account."],
    ["Paid Social Amplification", "Use organic winners for boosted posts and Meta campaigns with clear audiences, budgets and learning rules.", "Mini-project: prepare an amplification test."],
    ["Growth Experiments & CRO", "Run structured creative, CTA and posting experiments with hypothesis, sample, baseline and decision criteria.", "Hands-on: deliver an experiment backlog."],
    ["Social Growth Capstone", "Create and present a complete growth campaign including audience, content, community, paid support and reporting.", "Capstone: launch a portfolio-ready campaign case study."],
  ],
  "banking-operations-compliance": [
    ["Indian Banking & Financial System", "Understand RBI, banks, NBFCs, payment systems, account types, products, customer roles and regulatory ecosystem.", "Hands-on: map the Indian financial system."],
    ["Retail Banking Operations", "Learn account opening, deposits, withdrawals, payments, remittances, passbooks, statements and service workflows.", "Mini-project: process a simulated account opening case."],
    ["Corporate & Wholesale Banking", "Study trade finance, working capital, term loans, guarantees, current accounts and relationship management.", "Hands-on: compare retail and corporate product needs."],
    ["Customer Due Diligence", "Apply KYC verification, customer classification, beneficial ownership concepts, documentation and periodic review.", "Mini-project: complete a KYC checklist."],
    ["AML & Fraud Controls", "Understand suspicious transactions, red flags, transaction monitoring, reporting obligations and fraud investigation workflows.", "Hands-on: identify and escalate sample alerts."],
    ["Payments & Digital Banking", "Study NEFT, RTGS, IMPS, UPI, cards, wallets, APIs, settlement basics and transaction dispute handling.", "Mini-project: trace an end-to-end UPI transaction."],
    ["Credit & Lending Operations", "Cover application, bureau reports, underwriting, CIBIL-style risk indicators, sanctions, disbursement and monitoring.", "Hands-on: assess a simulated loan file."],
    ["Risk & Compliance", "Learn operational, credit, market, cyber and compliance risk, controls, audits, exceptions and escalation.", "Mini-project: create a risk and control matrix."],
    ["Banking Operations Security", "Study customer privacy, access control, teller controls, dual authorization, reconciliation and incident response.", "Hands-on: prepare an SOP for a sensitive process."],
    ["Case Management & Resolution", "Apply complaint handling, SLAs, escalation, documentation, root-cause analysis and customer communication.", "Hands-on: resolve a service case and write an RCA."],
    ["Banking Tools & Excel", "Use Excel for reconciliation, MIS, aging, exceptions, formulas, pivot reports and operational dashboards.", "Mini-project: build a daily operations MIS."],
    ["Banking Interview & Operations Capstone", "Combine end-to-end operations, compliance, risk controls, customer service and simulated branch scenarios.", "Capstone: present a banking operations case and interview answers."],
  ],
  "financial-analysis-wealth-planning": [
    ["Financial System & Personal Finance", "Understand financial statements, budgeting, inflation, interest, insurance needs and goal-based planning.", "Hands-on: build a household financial plan."],
    ["Accounting Fundamentals", "Study P&L, balance sheet, cash flow, accruals, depreciation, revenue recognition and financial statement links.", "Mini-project: prepare a basic statement model."],
    ["Ratio Analysis", "Calculate liquidity, solvency, profitability, efficiency, DuPont and growth ratios with peer benchmarking.", "Hands-on: interpret a company annual report."],
    ["Excel Financial Modeling", "Build model inputs, forecast formulas, scenarios, sensitivity tables, charts and validation controls.", "Mini-project: create a five-year financial model."],
    ["Investment Products", "Compare equity, debt, mutual funds, ETFs, insurance, alternatives and fixed-income risk/return features.", "Hands-on: construct an appropriate model portfolio."],
    ["Tax Planning Fundamentals", "Review income tax concepts, GST/TDS basics, deductions, tax documentation and compliance calendars.", "Mini-project: prepare a tax planning checklist."],
    ["Credit & Risk Analysis", "Analyze borrower capacity, collateral, covenants, ratings, credit ratios and early-warning indicators.", "Hands-on: grade a hypothetical loan portfolio."],
    ["Portfolio Construction", "Study asset allocation, diversification, rebalancing, SIPs, risk profiling and goal sequencing.", "Mini-project: build a life-stage portfolio proposal."],
    ["Wealth Management & Advisory", "Learn suitability, documentation, client discovery, fiduciary communication, reviews and disclosure discipline.", "Hands-on: conduct a mock client advisory session."],
    ["Fintech & Digital Payments", "Explore UPI, APIs, neo-banking, KYC digitization, robo-advice, security and regulatory technology.", "Mini-project: map a digital investment journey."],
    ["Case Studies & Due Diligence", "Evaluate investment cases, conflicts, market risks, model assumptions and evidence quality.", "Hands-on: prepare a due-diligence note."],
    ["Finance Capstone & Interview Prep", "Deliver a financial analysis, tax and investment plan with valuation, risks, recommendations and interview practice.", "Capstone: present a complete client wealth plan."],
  ],
  "brand-building-bootcamp": [
    ["Brand Strategy Foundations", "Define brand purpose, category, audience, tension, promise and competitive territory.", "Hands-on: write a one-page brand brief."],
    ["Consumer Psychology", "Apply needs, motivation, perception, cognitive biases, jobs-to-be-done and brand memory principles.", "Mini-project: map customer decision triggers."],
    ["Positioning & Differentiation", "Build positioning statements, perceptual maps, messaging pillars and proof points.", "Hands-on: create a category differentiation map."],
    ["Identity Design Systems", "Connect name, logo, type, color, tone, guidelines and visual consistency to brand strategy.", "Mini-project: develop a starter identity system."],
    ["Brand Storytelling", "Structure origin, tension, transformation and proof stories across owned and partner channels.", "Hands-on: write a brand manifesto and hero story."],
    ["Go-To-Market Planning", "Define launch audiences, channels, offer, creative, budget, timeline and success metrics.", "Hands-on: prepare a six-week GTM roadmap."],
    ["Organic Growth & Community", "Create content ecosystems, community rituals, UGC loops, partnerships and owned-media growth.", "Mini-project: design a community activation."],
    ["Influencer & Creator Strategy", "Plan creator fit, briefs, usage rights, disclosure, measurement and authentic collaboration.", "Hands-on: build a creator short-list and brief."],
    ["Performance Creatives", "Create hooks, value propositions, proof, CTA variants and iterative ad creative tests.", "Mini-project: develop a creative testing matrix."],
    ["Retention & CRM", "Use lifecycle messaging, segmentation, loyalty, referral and CRM journeys to improve repeat value.", "Hands-on: map a retention journey."],
    ["Brand Measurement", "Measure awareness, consideration, conversion, sentiment, share of voice and long-term brand equity.", "Hands-on: build a brand scorecard."],
    ["Live Brand Audit Capstone", "Audit a real brand across strategy, identity, messaging, GTM, community and growth performance.", "Capstone: present recommendations and 90-day action plan."],
  ],
  "performance-marketing-garage": [
    ["Performance Funnel & Unit Economics", "Map awareness, consideration, conversion and retention stages with CAC, LTV, margin and break-even metrics.", "Hands-on: build a campaign unit-economics model."],
    ["Tracking & Attribution", "Configure pixels, CAPI-style server events, GA4, UTMs, consent and attribution limitations.", "Hands-on: implement a measurement plan."],
    ["Audience & Market Segmentation", "Create personas, intent groups, remarketing pools, lookalikes and exclusion logic.", "Mini-project: define a layered audience strategy."],
    ["Creative Strategy & Ad Hooks", "Use pain, desire, proof, objection, mechanism and CTA frameworks for persuasive ad variants.", "Hands-on: produce a creative testing matrix."],
    ["Meta Media Buying", "Configure campaigns, ad sets, placements, optimization, delivery, budgets and scaling controls.", "Mini-project: set up a complete Meta campaign."],
    ["Google Ads & Conversion Search", "Build search structure, negative keywords, quality score improvements, bidding and landing-page alignment.", "Hands-on: launch a high-intent search account."],
    ["Landing Pages & CRO", "Improve page speed, hierarchy, proof, friction, forms and A/B tests for paid traffic conversion.", "Mini-project: audit a landing page and propose tests."],
    ["Budget Pacing & Scaling", "Apply daily budgets, ROAS targets, horizontal scaling, audience expansion and risk controls.", "Hands-on: simulate a scaling plan."],
    ["Reporting & Analytics", "Build dashboards for spend, CPM, CTR, CPC, CVR, CAC, ROAS, cohort and attribution reporting.", "Hands-on: deliver a weekly marketing report."],
    ["Campaign Troubleshooting", "Diagnose auction, delivery, tracking, creative fatigue, margin and funnel issues with a root-cause checklist.", "Mini-project: rescue an underperforming campaign."],
    ["Media Plan & Forecasting", "Allocate channel budgets, define scenarios, seasonality, production capacity and KPI milestones.", "Hands-on: build a 90-day media plan."],
    ["Growth Audit Capstone", "Audit tracking, funnel, creative, audience, budget and reporting for a live or simulated brand.", "Capstone: present a prioritized optimization plan and ROI forecast."],
  ],
  "frontend-development": [
    ["Web Foundations & Setup", "Set up VS Code, Git, GitHub, browser DevTools, a project structure and understand the web request lifecycle.", "Hands-on: publish a semantic first webpage."],
    ["Semantic HTML5", "Use document structure, forms, tables, media, ARIA basics, metadata and accessible landmarks.", "Mini-project: build an accessible product page."],
    ["Modern CSS3 & Flexbox", "Master the cascade, specificity, units, box model, flexbox, custom properties and responsive patterns.", "Hands-on: recreate a responsive layout."],
    ["CSS Grid & Responsive Design", "Create complex grids, breakpoint strategies, fluid typography, container queries and mobile-first components.", "Mini-project: build a responsive dashboard shell."],
    ["JavaScript ES6+", "Learn variables, scopes, closures, arrays, objects, classes, modules, destructuring and higher-order functions.", "Hands-on: complete a JavaScript logic library."],
    ["DOM & Browser APIs", "Manipulate the DOM, handle events, storage, forms, fetch, observers and browser state safely.", "Mini-project: build an interactive task application."],
    ["Asynchronous JavaScript", "Use promises, async/await, fetch, error handling, cancellation, loading states and race conditions.", "Hands-on: integrate a paginated public API."],
    ["Git & Collaborative Workflow", "Practice branching, pull requests, merge conflicts, commits, rebasing concepts and code review hygiene.", "Mini-project: collaborate through a feature branch."],
    ["React Components & State", "Build reusable JSX components, props, state, controlled forms, effects and rendering patterns.", "Hands-on: create a feature-rich React interface."],
    ["React Routing & Data", "Implement React Router, URL state, layouts, loading/error states, API integration and protected routes.", "Mini-project: build a routed course catalog."],
    ["State Management", "Choose Context or Redux Toolkit based on complexity; manage actions, selectors and derived state.", "Hands-on: refactor a global cart or dashboard state."],
    ["Accessibility & Performance", "Apply keyboard support, focus, contrast, semantic UI, image optimization, memoization and bundle analysis.", "Mini-project: run and fix an accessibility/performance audit."],
    ["Testing & Debugging", "Write Vitest/Jest and React Testing Library tests for components, hooks, forms and async flows.", "Hands-on: achieve focused test coverage for a core feature."],
    ["Deployment & Capstone", "Configure environment variables, build checks, CI basics and deployment; complete and present a polished frontend application.", "Capstone: deploy a portfolio project with documentation."],
  ],
  "backend-development": [
    ["Backend Foundations & HTTP", "Understand clients, servers, DNS, TLS, HTTP methods, status codes, headers, REST resources and API contracts.", "Hands-on: inspect and document real HTTP traffic."],
    ["Node.js Runtime & Async Patterns", "Use modules, event loop concepts, streams, buffers, file system APIs, promises and error-first patterns.", "Mini-project: build a Node CLI utility."],
    ["Express & MVC Architecture", "Structure routes, controllers, services, configuration and middleware in a maintainable Express application.", "Hands-on: create a layered CRUD API."],
    ["Middleware & Error Handling", "Implement logging, CORS, validation, centralized errors, rate limits, request IDs and async error boundaries.", "Mini-project: harden an Express service."],
    ["SQL Databases & Design", "Normalize relational data, define constraints, indexes, transactions, joins and migrations.", "Hands-on: model users, orders and inventory."],
    ["MongoDB & Data Modeling", "Choose embedded versus referenced documents, schema validation, indexes, aggregation, transactions and data lifecycle.", "Hands-on: build a MongoDB-backed catalog."],
    ["Authentication & Sessions", "Implement registration, password hashing, login, cookies, refresh/rotation concepts and secure session handling.", "Hands-on: create a secure account flow."],
    ["Authorization & RBAC", "Apply JWT or session authorization, ownership checks, roles, permissions, route guards and least privilege.", "Mini-project: protect APIs by role and resource."],
    ["API Security & Validation", "Prevent injection, XSS impact, mass assignment, brute force and replay; validate schemas and secrets.", "Hands-on: security-review an API."],
    ["Swagger & API Documentation", "Define OpenAPI schemas, examples, authentication, versioning and generated API documentation.", "Mini-project: publish complete API specs."],
    ["Caching, Uploads & Background Jobs", "Use Redis basics, cache invalidation, file validation/uploads and background queue patterns.", "Hands-on: cache a route and process an async upload."],
    ["Testing & CI/CD", "Write unit/integration tests, mocks, Supertest checks, coverage thresholds and GitHub Actions CI.", "Hands-on: automate a test and lint pipeline."],
    ["Docker & Deployment", "Containerize Node services, manage environment variables, health checks, reverse proxies and production logs.", "Mini-project: deploy a containerized API."],
    ["Backend Capstone & Interview Prep", "Deliver a secure REST service with SQL/NoSQL persistence, auth, docs, tests, CI/CD and production monitoring.", "Capstone: present architecture and interview trade-offs."],
  ],
  "full-stack-development": [
    ["Full-Stack Foundations & Setup", "Configure Git, VS Code, npm, environment variables, monorepo concepts and full-stack architecture.", "Hands-on: scaffold a React and Express workspace."],
    ["HTML, CSS & Responsive UI", "Build semantic HTML, modern CSS, Flexbox/Grid, responsive layouts and accessible components.", "Mini-project: create the application shell."],
    ["JavaScript & TypeScript Fundamentals", "Master ES6+, async JavaScript, modules, closures, DOM concepts and practical TypeScript types.", "Hands-on: implement typed utility functions."],
    ["React Components & Routing", "Build reusable components, hooks, forms, layouts, React Router and loading/error boundaries.", "Hands-on: create a routed feature interface."],
    ["Redux/State Management", "Manage server and client state, Redux Toolkit slices, selectors, caching and optimistic UI patterns.", "Mini-project: implement global application state."],
    ["Node.js & Express MVC", "Build Express services with controllers, services, middleware, centralized errors and validation.", "Hands-on: create core REST resources."],
    ["Relational SQL & Normalization", "Model entities, foreign keys, indexes, joins, transactions and migrations.", "Mini-project: design normalized application schema."],
    ["MongoDB & NoSQL Modeling", "Choose embedded or referenced data, schema validation, aggregation, indexes and transactions.", "Hands-on: integrate an optional document store feature."],
    ["Authentication & Authorization", "Implement password hashing, JWT/sessions, refresh tokens, RBAC and protected routes.", "Hands-on: add a secure login and role system."],
    ["API Security & Swagger", "Apply OWASP controls, rate limiting, validation, CORS, secrets and OpenAPI documentation.", "Mini-project: security-test and document APIs."],
    ["Testing & Quality", "Write React, API, unit and integration tests with coverage and debugging practices.", "Hands-on: add tests for a critical user journey."],
    ["Jenkins & GitHub Actions CI/CD", "Build lint/test/deploy pipelines, artifacts, environment approvals and rollback rules.", "Hands-on: automate checks and deployment."],
    ["Docker & Cloud Deployment", "Containerize frontend/backend, configure DNS/TLS, environment secrets and cloud hosting.", "Mini-project: deploy the application with containers."],
    ["Performance & Observability", "Optimize rendering, API queries, caching, Redis basics, logs, metrics and tracing.", "Hands-on: diagnose and improve a slow workflow."],
    ["Security Review & Portfolio Polish", "Run threat modeling, dependency checks, responsive QA, accessibility review and project documentation.", "Hands-on: prepare demos, architecture diagrams and README."],
    ["Full-Stack Capstone & Interviews", "Build an end-to-end MERN-style product with auth, payments or external APIs, testing, CI/CD and deployment.", "Capstone: present system design, demo, trade-offs and interview answers."],
  ],
  "dsa-fundamentals-python": [
    ["Complexity Analysis & Environment", "Set up Python, Jupyter/VS Code and analyze Big-O time/space, loops, amortized costs and memory trade-offs.", "Hands-on: compare algorithm growth empirically."],
    ["Arrays & Strings", "Use indexing, slicing, prefix sums, in-place updates, string matching and Python collections.", "Mini-project: solve five array/string interview patterns."],
    ["Two Pointers & Sliding Window", "Apply fast/slow pointers, opposite pointers and dynamic windows to optimize sequence problems.", "Hands-on: solve subarray and string optimization problems."],
    ["Hashing, Maps & Sets", "Use hashing for frequency, duplicate, pair-sum, anagrams and rolling lookup problems.", "Mini-project: implement a cache-like lookup solution."],
    ["Recursion & Backtracking", "Trace recursion trees, states, pruning, combinations, permutations and memoized decisions.", "Hands-on: solve subset and board problems."],
    ["Searching & Sorting", "Implement binary search variants, merge sort, quicksort and stable sorting decisions.", "Mini-project: optimize search and sort edge cases."],
    ["Linked Lists", "Build nodes, reversal, cycle detection, merge, midpoint and dummy-head patterns.", "Hands-on: solve linked-list pointer problems."],
    ["Stacks & Queues", "Use stack/queue semantics, monotonic stacks, deque patterns, BFS queue and expression evaluation.", "Mini-project: implement monotonic and parenthesis solutions."],
    ["Trees & Binary Search Trees", "Cover traversals, height, depth, balance, BST operations, lowest common ancestor and serialization.", "Hands-on: implement a reusable tree toolkit."],
    ["Heaps & Priority Queues", "Use heap properties, top-K, merge streams, scheduling and Python heapq patterns.", "Mini-project: solve streaming and top-K problems."],
    ["Graphs: Traversal & Shortest Paths", "Implement adjacency representations, BFS, DFS, Dijkstra, Bellman-Ford concepts and cycle detection.", "Hands-on: model and solve a route problem."],
    ["Graphs: MST & Advanced Patterns", "Study union-find, Kruskal/Prim concepts, bridges, articulation points and topological sorting.", "Mini-project: implement dependency scheduling."],
    ["Dynamic Programming", "Use memoization, tabulation, state transitions, knapsack, subsequences and optimization patterns.", "Hands-on: compare brute-force, memoized and tabulated solutions."],
    ["Greedy, Bit & Interview Capstone", "Apply interval greedy, bit manipulation, pattern recognition, mock interviews and timed problem solving.", "Capstone: solve and explain a curated interview set."],
  ],
  "competitive-programming-foundations": [
    ["C++ Competitive Setup", "Configure C++, STL, fast I/O, debugging, bit operations and a reproducible contest template.", "Hands-on: submit template programs and analyze runtime."],
    ["Complexity & Proof", "Derive constraints, Big-O behavior, correctness proofs and proof patterns for greedy and dynamic solutions.", "Mini-project: create a constraint-driven solution sheet."],
    ["Arrays, Strings & Two Pointers", "Solve high-volume sequence problems using prefixes, hashing, windows and pointer optimizations.", "Hands-on: solve a timed mixed problem set."],
    ["Greedy Algorithms", "Apply exchange arguments, intervals, sorting, local choices and counterexample detection.", "Mini-project: solve and prove greedy solutions."],
    ["Dynamic Programming", "Master knapsack, LIS, interval DP, digit/state DP concepts, memoization and optimization.", "Hands-on: implement three DP state models."],
    ["Advanced Graph Algorithms", "Use shortest paths, MST, flow concepts, strongly connected components, bipartite matching and LCA.", "Mini-project: solve a graph contest problem set."],
    ["Number Theory & Combinatorics", "Study primes, modular arithmetic, sieve, exponentiation, permutations, combinations and probability.", "Hands-on: implement fast modular algorithms."],
    ["Bitmask & State Compression", "Use bitmasks, subset DP, set operations and efficient state representations.", "Mini-project: solve a bitmask DP problem."],
    ["Data Structures for Contests", "Apply segment trees, Fenwick trees, heaps, ordered sets, DSU and sparse tables.", "Hands-on: implement range and dynamic queries."],
    ["Strings & Advanced Algorithms", "Study KMP, Z, hashing, tries and rolling-hash collision considerations.", "Mini-project: solve pattern-matching problems."],
    ["Contest Strategy & Debugging", "Plan reading, implementation, testing, stress tests, brute-force validation and time management.", "Hands-on: run a mock contest and review mistakes."],
    ["Interview & Competitive Capstone", "Complete mixed advanced problems, write explanations, optimize edge cases and present trade-offs.", "Capstone: deliver a ranked mock-contest performance portfolio."],
  ],
};

const learnerNames = [
  ["Aarav Sharma", "Final-year Student"], ["Neha Kapoor", "Marketing Professional"], ["Riya Mehta", "Data Analyst"],
  ["Kabir Singh", "Software Engineer"], ["Ananya Verma", "Career Switcher"], ["Vikram Patel", "Banking Professional"],
  ["Sneha Iyer", "Product Designer"], ["Arjun Nair", "Full Stack Learner"], ["Meera Joshi", "Business Graduate"],
  ["Rahul Gupta", "Content Creator"], ["Pooja Rao", "AI Enthusiast"], ["Dev Malhotra", "Finance Analyst"],
  ["Isha Bhat", "Frontend Developer"], ["Aditya Jain", "Engineering Student"], ["Tara Deshmukh", "Video Creator"], ["Kunal Das", "Aspiring Developer"],
];

async function seed() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is missing in .env");
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected.");

  const instructorRole = await UserRoles.findOneAndUpdate(
    { user_type: "instructor" },
    { $set: { description: "VELHU course instructor" }, $setOnInsert: { user_type: "instructor" } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );
  const studentRole = await UserRoles.findOneAndUpdate(
    { user_type: "student" },
    { $set: { description: "VELHU seeded learner" }, $setOnInsert: { user_type: "student" } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  const instructor = await Users.findOneAndUpdate(
    { email: "mentor@velhu.in" },
    { $set: { name: "VELHU Expert Mentor", role_id: instructorRole._id, isEmailVerified: true } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: { password: await bcrypt.hash("Velhu@Seeder123", 12) } },
  );
  await UserDetails.findOneAndUpdate(
    { user_id: instructor._id },
    { $set: { bio: "Industry-focused VELHU educator.", phone: "+91 97944 03924", username: "velhu-expert-mentor", instructorStatus: "approved" } },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
  );

  const categories = {};
  for (const name of exactCategories) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    categories[name] = await Categories.findOneAndUpdate(
      { $or: [{ name }, { slug }] },
      { $set: { name, slug, description: `Practical VELHU programs in ${name}.`, isActive: true } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
  }

  const removedCourse = await Courses.findOne({ slug: "professional-video-editing" }).select("_id").lean();
  if (removedCourse) {
    await CourseDetails.deleteMany({ courseId: removedCourse._id });
    await Modules.deleteMany({ courseId: removedCourse._id });
    await Lessons.deleteMany({ courseId: removedCourse._id });
    await Quizzes.deleteMany({ courseId: removedCourse._id });
    await Reviews.deleteMany({ courseId: removedCourse._id });
    await Courses.deleteOne({ _id: removedCourse._id });
    console.log("Removed Professional Video Editing.");
  }

  for (let index = 0; index < courseSeed.length; index += 1) {
    const [categoryName, title, slug, level, format, price, description, thumbnail, fallbackModules] = courseSeed[index];
    const deepModules = deepSyllabi[slug];
    const moduleTitles = deepModules
      ? deepModules.map((module) => module[0])
      : fallbackModules;
    const moduleDetails = deepModules
      ? deepModules
      : fallbackModules.map((moduleTitle) => [
          moduleTitle,
          `Explore ${moduleTitle} through guided lessons, tools, demonstrations, practical exercises and mentor feedback.`,
          `Hands-on: complete a practical ${moduleTitle.toLowerCase()} exercise and document the outcome.`,
        ]);
    const course = await Courses.findOneAndUpdate(
      { slug },
      {
        $set: {
          title, description, shortDescription: description, thumbnail, previewVideo: "",
          instructorId: instructor._id, categoryId: categories[categoryName]._id,
          level, format, courseLanguage: "English", price, discount: 0, totalFee: price,
          currency: "INR", partialPaymentEnabled: price > 0, minimumPayment: Math.round(price * 0.25),
          duration: { hours: moduleDetails.length >= 14 ? 84 : moduleDetails.length >= 12 ? 72 : 60, minutes: 0 },
          requirements: ["Basic computer literacy", "Stable internet connection", "Interest in practical projects"],
          whatYouWillLearn: moduleTitles, tags: moduleTitles.map((item) => item.toLowerCase()),
          status: "published", isPublished: true, publishedAt: new Date(),
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    await CourseDetails.findOneAndUpdate(
      { courseId: course._id },
      {
        $set: {
          courseId: course._id, instructorId: instructor._id, detailedDescription: description,
          courseOutline: `${format} VELHU program with structured modules, projects, mentor support, and certification.`,
          teacherName: instructor.name, teacherDesignation: "VELHU Expert Mentor",
          teacherBio: "Industry-focused educator delivering practical, career-ready learning at VELHU.",
          teacherImg: "", demoVideo: "",
          syllabus: moduleDetails.map((module, moduleIndex) => ({
            title: `Module ${String(moduleIndex + 1).padStart(2, "0")}: ${module[0]}`,
            description: `${module[1]} ${module[2]}`,
          })),
          faqs: [
            { question: "Is this course beginner friendly?", answer: level === "advanced" ? "Some prior subject knowledge is recommended; foundational concepts are refreshed before advanced work." : "Yes. The course progresses step by step and includes practical exercises." },
            { question: "Does the course include certification?", answer: "Yes. Eligible learners receive a VELHU completion certificate after completing the course requirements." },
          ],
          targetAudience: ["Students", "Working professionals", "Career switchers"],
          prerequisites: ["Basic computer literacy", "Stable internet connection"],
          certificateEnabled: true,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );

    let finalLesson = null;
    for (let moduleIndex = 0; moduleIndex < moduleDetails.length; moduleIndex += 1) {
      const [topicTitle, topicDescription, projectDescription] = moduleDetails[moduleIndex];
      const moduleTitle = `Module ${String(moduleIndex + 1).padStart(2, "0")}: ${topicTitle}`;
      const module = await Modules.findOneAndUpdate(
        { courseId: course._id, order: moduleIndex + 1 },
        {
          $set: {
            title: moduleTitle,
            description: `${topicDescription} ${projectDescription}`,
            isPublished: true,
          },
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: { courseId: course._id, order: moduleIndex + 1 } },
      );
      finalLesson = await Lessons.findOneAndUpdate(
        { courseId: course._id, moduleId: module._id, order: 1 },
        {
          $set: {
            title: topicTitle,
            description: `${topicDescription} ${projectDescription}`,
            content: `${topicTitle}\n\n${topicDescription}\n\n${projectDescription}\n\nComplete the exercise, submit the result for mentor feedback, and document the key learning.`,
            videoUrl: "", completed: false, isPublished: true,
          },
        },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: { courseId: course._id, moduleId: module._id, order: 1 } },
      );
    }
    await Quizzes.findOneAndUpdate(
      { courseId: course._id, title: `${title} Knowledge Check` },
      {
        $set: {
          userId: instructor._id,
          lessonId: finalLesson._id,
          type: "mcq",
          content: `Which learning method best supports mastery of ${title}?`,
          options: [
            { text: "Structured lessons with practical projects and mentor feedback", isCorrect: true },
            { text: "Watching without completing exercises", isCorrect: false },
            { text: "Skipping assessments", isCorrect: false },
            { text: "Avoiding real-world application", isCorrect: false },
          ],
          explanation: "Practical projects and mentor feedback turn concepts into career-ready skills.",
          points: 5, difficulty: "medium", isAnswered: false,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: { courseId: course._id, title: `${title} Knowledge Check` } },
    );

    const [learnerName, roleTag] = learnerNames[index];
    const learner = await Users.findOneAndUpdate(
      { email: `learner${index + 1}@velhu.in` },
      { $set: { name: learnerName, role_id: studentRole._id, isEmailVerified: true } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: { password: await bcrypt.hash("VelhuLearner@2026", 12) } },
    );
    await UserDetails.findOneAndUpdate(
      { user_id: learner._id },
      { $set: { phone: "", username: `learner-${index + 1}`, instructorStatus: "none" } },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
    await Reviews.findOneAndUpdate(
      { userId: learner._id, courseId: course._id },
      {
        $set: {
          rating: 4.5 + ((index % 3) * 0.25),
          comment: `${title} helped me understand the concepts step by step and apply them to a useful portfolio project.`,
          learnerName, roleTag, categoryName, isApproved: true,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    );
    console.log(`Seeded ${title}`);
  }

  console.log(`VELHU seed completed: ${courseSeed.length} courses across ${exactCategories.length} categories.`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error("VELHU seed data failed:", error);
  await mongoose.disconnect().catch(() => { });
  process.exit(1);
});
