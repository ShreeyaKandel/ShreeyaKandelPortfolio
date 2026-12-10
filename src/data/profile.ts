// Single source of truth: the page, structured data, llms.txt and sitemap all read from here.
// Text supports [label](url) links.

export const site = {
  url: "https://www.shreeya.info.np/",
  name: "Shreeya Kandel",
  title: "Shreeya Kandel | Chartered Accountant, Oslo | IFRS, Audit & Tax",
  description:
    "Shreeya Kandel is a Chartered Accountant (ICAI) based in Oslo, Norway, with 6+ years in IFRS financial reporting, statutory and tax audit, and indirect tax across Nepal, India and Australia. Most recently in Finance at MetLife Nepal. Open to finance, accounting and audit roles in Norway.",
  metaDescription:
    "Shreeya Kandel, Chartered Accountant (ICAI) in Oslo, Norway. IFRS reporting, statutory and tax audit, GST and VAT. Open to finance roles in Norway.",
  shortDescription:
    "Chartered Accountant (ICAI) in Oslo, Norway. IFRS reporting, statutory and tax audit, indirect tax. Open to finance roles in Norway.",
  modified: new Date().toISOString().slice(0, 10),
  email: "contact@shreeya.info.np",
  domain: "shreeya.info.np",
  linkedin: "https://www.linkedin.com/in/kandelshreeya",
  cv: "assets/Shreeya-Kandel-CV.pdf",
  photo: "assets/shreeya-kandel.webp",
  ogImage: "assets/og-card.png",
};

export const links = {
  metlife: "https://www.metlife.com.np/",
  icai: "https://www.icai.org/",
};

export const facts = [
  ["Based in", "Oslo, Norway"],
  ["Most recent role", `Finance, [MetLife Nepal](${links.metlife})`],
  ["Looking for", "Finance, reporting, audit and tax roles"],
  ["Languages", "English (proficient), Norwegian (A2, actively learning), Nepali, Hindi"],
] as const;

export const about = [
  "I am a Chartered Accountant ([ICAI](https://www.icai.org/)). Most recently I worked in the Finance team at [MetLife Nepal](https://www.metlife.com.np/) on IFRS reporting, reconciliations, variance analysis and internal controls in a multinational insurance environment.",
  "Before that I led statutory audits and tax compliance in Nepal, India and for Australian clients. My clients span banking, construction, manufacturing, hospitality, aviation, microfinance and international NGOs.",
  "I have recently relocated to Oslo. I work professionally in English, am studying Norwegian actively (currently A2) and am looking for a finance team in Norway that values careful reporting, strong controls and clear communication.",
];

export const stats = [
  ["6+ yrs", "audit, tax and finance"],
  ["3 countries", "Nepal, India, Australia"],
  ["CA (ICAI)", "qualified May 2024"],
  ["AUD 50M", "largest client turnover prepared"],
] as const;

export const jobs = [
  {
    role: "Finance",
    org: `[MetLife Nepal](${links.metlife})`,
    dates: "Aug 2025 – Nov 2026",
    place: "Lalitpur, Nepal",
    points: [
      "Supported financial reporting and compliance processes in a multinational insurance environment.",
      "Prepared IFRS-compliant financial statements and assisted with month-end and year-end closing.",
      "Conducted account reconciliations and variance analysis to improve reporting accuracy and transparency.",
      "Strengthened internal control frameworks aligned with global corporate governance standards.",
      "Assisted audits by preparing schedules and documentation and resolving audit queries; contributed to process improvements in financial reporting workflows.",
    ],
  },
  {
    role: "Senior Manager",
    org: "[DS Accounting & Advisors](https://dsaccountant.com.au/)",
    dates: "Sept 2024 – Aug 2025",
    place: "Kathmandu, Nepal (Australian clients)",
    points: [
      "Managed complete accounting for The Occidental Hotel and Falcha Pty Ltd (hospitality).",
      "Prepared financial statements for entities with turnover of up to AUD 50 million, and prepared and lodged Income Tax Returns for companies and individuals, including directors and shareholders.",
      "Lodged monthly and quarterly Business Activity Statements (BAS) covering GST, PAYG and fuel tax credits.",
      "Handled company registration and ABN, TFN, GST and PAYG set-up through the ASIC and ATO portals.",
      "Ran end-to-end payroll, including STP reporting, superannuation compliance and annual PAYG summaries.",
    ],
  },
  {
    role: "Audit Manager",
    org: "[B.R. Parajuli & Associates](https://www.brpnepal.com/), Chartered Accountants",
    dates: "Jul 2024 – Aug 2025",
    place: "Kathmandu, Nepal",
    points: [
      "Audit Manager for the statutory audit of [Rastra Utthan Laghubittya Sansthan Limited](https://rulbsl.com.np/) (microfinance institution) and led its implementation of Nepal Financial Reporting Standards (NFRS, aligned with IFRS).",
      "Audit Manager for statutory audits of [Altitude Air Pvt. Ltd.](https://altitudeairnepal.com/) and [Heli Everest Pvt. Ltd.](https://helieverest.com/) (aviation), [International Center for Transitional Justice (ICTJ, international NGO)](https://www.ictj.org/), [Bandipur Cable Car & Tourism Limited](https://bandipurhill.com/) and [R.K.D. Holdings Limited](https://rkdholdings.com.np/rkd-holdings/).",
      "Team Leader for the project cost certification of [Athilaya Lodge Pvt. Ltd.](https://athilaya.com/) (hospitality), on behalf of [Machhapuchre Bank Ltd.](https://www.machbank.com/)",
      "Prepared business and financial plans and projections, and handled TDS (tax deducted at source) and VAT filings and overall tax compliance.",
      "Led kick-off meetings, prepared and executed audit plans, and prepared audit reports and took part in exit meetings.",
    ],
  },
  {
    role: "Audit Assistant (from Apr 2023) / Article Assistant",
    org: "Ajay K. Jain & Company, Chartered Accountants",
    dates: "Apr 2020 – Jun 2024",
    place: "New Delhi, India",
    points: [
      "Conducted tax audits and prepared and finalised the Tax Audit Report (Indian forms 3CA/3CB and 3CD) for companies and firms.",
      "Provided tax planning and compliance: prepared, drafted and filed Income Tax Returns and assisted senior tax team members with Income Tax scrutiny submissions.",
      "Computed Minimum Alternate Tax (s.115JB), Alternative Minimum Tax (s.115JC) and Advance Tax (s.208) under the Indian Income Tax Act.",
      "Performed statutory audits across industries; assisted with financial statements per Schedule III of the Companies Act and audit reports per CARO 2020.",
      "Prepared and submitted Forms 15CA/15CB and TDS returns (24Q/26Q/27Q), and reconciled TDS against Form 26AS.",
      "Prepared and finalised GST returns, including the annual return and reconciliation statement, and reconciled books to GSTR-2A, 3B and 1.",
    ],
  },
];

export const articleship = [
  [
    "Banking & Finance",
    "[UCO Bank](https://www.ucobank.com/), [ICICI Bank](https://www.icici.bank.in/), [Karur Vysya Bank](https://www.kvb.bank.in/), [REC](https://recindia.nic.in/)",
    "Loan sanction and recovery scrutiny; control reviews over cash, ATM and locker; customer KYC and bank MIS review; Lender Financial Advisor for a hydropower project.",
  ],
  [
    "Construction",
    "[Rail Vikas Nigam Limited](https://rvnl.org/) (100% government-held PSU)",
    "Capital projects review; HR and payroll; administration process review; accounts, finance and statutory compliance.",
  ],
  [
    "Manufacturing",
    "[Makalu Distillery Pvt. Ltd.](https://suvidhasewa.com.np/ssf-company/makalu-distillery-pvt-ltd/), [Bodycare International Ltd.](https://bodycareapparels.com/)",
    "Procure-to-pay process; HR and payroll; accounts, finance and statutory compliance; capital expenditure and projects review.",
  ],
] as const;

export const skills = [
  ["Reporting", "IFRS and NFRS reporting, month-end and year-end close, reconciliations, variance analysis"],
  ["Audit", "Statutory audit, tax audit, internal controls, audit planning and reporting, team leadership"],
  ["Tax", "Direct and indirect tax: GST, VAT, TDS, Indian Income Tax, Australian BAS, PAYG and ITR"],
  ["Payroll", "End-to-end payroll, STP reporting, superannuation compliance"],
  ["Software", "Xero, MYOB, QuickBooks, Tally Prime, Odoo, Payroller, Finacle, Flexcube, Busy, Microsoft Excel, Office and PowerPoint"],
  ["Languages", "English (proficient, working language), Norwegian (A2, actively learning), Nepali and Hindi (proficient)"],
] as const;

export const softSkills = [
  ["Fast learner", "Moved across Indian, Nepali and Australian tax and reporting rules, and is now actively learning Norwegian (A2)."],
  ["Enthusiastic and curious", "Keen to pick up new systems, standards and sectors, and to keep improving how work gets done."],
  ["Attention to detail", "Reconciliations, variance analysis and audit documentation where accuracy matters."],
  ["Team leadership", "Led audit teams, kick-off meetings and exit meetings as Audit Manager."],
  ["Clear communication", "Worked directly with Australian clients and wrote audit reports for boards and regulators."],
  ["Adaptable", "Client work across banking, aviation, hospitality, microfinance, NGOs, manufacturing and insurance."],
  ["Reliable under deadlines", "Month-end and year-end closes, BAS, GST and TDS filings delivered on time."],
  ["Integrity and discretion", "Chartered Accountant who works with confidential data and strong internal controls."],
] as const;

export const education = [
  {
    title: "Chartered Accountant (CA)",
    org: `[The Institute of Chartered Accountants of India (ICAI)](${links.icai})`,
    meta: "CPT June 2017 · IPCC May 2018 / Nov 2019 · Final: Group II Nov 2022, Group I May 2024",
  },
  {
    title: "Higher Secondary Education (Grade 11–12, Business)",
    org: "[Higher Secondary Education Board, Nepal](https://www.neb.gov.np/) (now National Examinations Board)",
    meta: "2015 · Result 73.85%",
  },
];

export const faq = [
  ["Who is Shreeya Kandel?", "A Chartered Accountant ([ICAI](https://www.icai.org/)) in Oslo, Norway, working in IFRS financial reporting, statutory and tax audit, and direct and indirect tax, with experience in Nepal, India and Australia."],
  ["Where is Shreeya Kandel based?", "Oslo, Norway. She recently relocated from Nepal and is actively learning Norwegian (currently A2)."],
  ["Can she work in English?", "Yes. English is her proficient working language, used with international and Australian clients and in written audit reports. She is also studying Norwegian actively, currently at A2."],
  ["What roles is she looking for?", "Finance and accounting roles in Norway: financial reporting, finance or financial controller analyst, audit and tax."],
  ["What are her qualifications?", "Chartered Accountant (CA) from the [Institute of Chartered Accountants of India (ICAI)](https://www.icai.org/). Final: Group II November 2022, Group I May 2024."],
  ["Which standards and systems does she know?", "IFRS and NFRS, Indian and Nepali tax law, Australian BAS and PAYG, and systems including Xero, MYOB, QuickBooks, Tally Prime and Odoo."],
  ["How do I contact her?", `Email [${site.email}](mailto:${site.email}) or message her on [LinkedIn](${site.linkedin}).`],
] as const;

export const knowsAbout = [
  "IFRS financial reporting", "NFRS", "Statutory audit", "Tax audit", "Direct tax",
  "Indirect tax (GST, VAT, TDS)", "Account reconciliations", "Variance analysis", "Internal controls",
  "Payroll", "Business Activity Statements (Australia)", "Team leadership", "Fast learning", "Attention to detail", "Xero", "MYOB", "QuickBooks", "Tally Prime", "Odoo",
];
