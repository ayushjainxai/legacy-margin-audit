export type IndustryId =
  | 'manufacturing'
  | 'textiles'
  | 'jewellery'
  | 'trade';

export interface AuditInputs {
  industry: IndustryId;
  headcount: number; // 5 to 250 staff
  weeklyManualHours: number; // 2 to 30 hours per staff
  monthlyShootSpend: number; // ₹50,000 to ₹50,00,000
}

export interface AuditResults {
  monthlyPaperworkSavings: number;
  monthlyShootSavings: number;
  totalMonthlySavings: number;
  totalAnnualSavings: number;
}

export interface IndustryConfig {
  id: IndustryId;
  label: string;
  automations: [string, string, string];
}

export const AUDIT_CONSTANTS = {
  WEEKS_PER_MONTH: 4.33,
  AVG_HOURLY_COST_INR: 450,
  PAPERWORK_REDUCTION_RATE: 0.72,
  SHOOT_REDUCTION_RATE: 0.78,
  MONTHS_PER_YEAR: 12,
  MIN_HEADCOUNT: 5,
  MAX_HEADCOUNT: 250,
  MIN_WEEKLY_HOURS: 2,
  MAX_WEEKLY_HOURS: 30,
  MIN_SHOOT_SPEND: 50_000,
  MAX_SHOOT_SPEND: 5_000_000,
  SHOOT_SPEND_STEP: 50_000,
} as const;

export const NEWSLETTER_URL =
  'https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7532691067872256000';

export const INDUSTRIES: IndustryConfig[] = [
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    automations: [
      'Auto-match Tally POs, GRNs, and GSTR-2B invoices',
      'Audit transporter freight bills against vendor rate sheets',
      'Generate studio catalogs from CAD or shop-floor photos',
    ],
  },
  {
    id: 'textiles',
    label: 'Textiles',
    automations: [
      'Reconcile weaver challans and fabric shrinkage logs automatically',
      'Flag GSTR-2B mismatches across job-work vendor bills',
      'Render multi-colourway lookbooks from one garment shoot',
    ],
  },
  {
    id: 'jewellery',
    label: 'Jewellery',
    automations: [
      'Verify karigar metal-issue vouchers and HUID hallmark registers',
      'Cross-check GIA and IGI certificates against Tally invoices',
      'Produce macro bridal catalogs without vault transit shoots',
    ],
  },
  {
    id: 'trade',
    label: 'Trade',
    automations: [
      'Match high-volume Tally bills and GSTR-2B credit claims',
      'Catch duplicate freight charges and scheme-slab errors instantly',
      'Create packaging-locked B2B dealer flyers in minutes',
    ],
  },
];

export const INDUSTRY_MAP: Record<IndustryId, IndustryConfig> = {
  manufacturing: INDUSTRIES[0],
  textiles: INDUSTRIES[1],
  jewellery: INDUSTRIES[2],
  trade: INDUSTRIES[3],
};

export const DEFAULT_INPUTS: AuditInputs = {
  industry: 'manufacturing',
  headcount: 40,
  weeklyManualHours: 12,
  monthlyShootSpend: 500_000,
};

/**
 * Pure deterministic client-side savings calculation:
 * - Monthly Paperwork Savings = (Staff * Hours * 4.33 * 450) * 0.72
 * - Monthly Shoot Savings = Shoot Spend * 0.78
 * - Total Annual Savings = (Monthly Paperwork Savings + Monthly Shoot Savings) * 12
 */
export function calculateMarginAudit(inputs: AuditInputs): AuditResults {
  const headcount = Math.min(
    AUDIT_CONSTANTS.MAX_HEADCOUNT,
    Math.max(AUDIT_CONSTANTS.MIN_HEADCOUNT, Math.round(inputs.headcount))
  );
  const weeklyManualHours = Math.min(
    AUDIT_CONSTANTS.MAX_WEEKLY_HOURS,
    Math.max(AUDIT_CONSTANTS.MIN_WEEKLY_HOURS, inputs.weeklyManualHours)
  );
  const monthlyShootSpend = Math.min(
    AUDIT_CONSTANTS.MAX_SHOOT_SPEND,
    Math.max(AUDIT_CONSTANTS.MIN_SHOOT_SPEND, inputs.monthlyShootSpend)
  );

  const monthlyPaperworkSavings =
    headcount *
    weeklyManualHours *
    AUDIT_CONSTANTS.WEEKS_PER_MONTH *
    AUDIT_CONSTANTS.AVG_HOURLY_COST_INR *
    AUDIT_CONSTANTS.PAPERWORK_REDUCTION_RATE;

  const monthlyShootSavings =
    monthlyShootSpend * AUDIT_CONSTANTS.SHOOT_REDUCTION_RATE;

  const totalMonthlySavings = monthlyPaperworkSavings + monthlyShootSavings;
  const totalAnnualSavings =
    totalMonthlySavings * AUDIT_CONSTANTS.MONTHS_PER_YEAR;

  return {
    monthlyPaperworkSavings,
    monthlyShootSavings,
    totalMonthlySavings,
    totalAnnualSavings,
  };
}

/**
 * Formats an exact rupee amount using the Indian numbering system (e.g., ₹50,00,000).
 */
export function formatINR(amount: number): string {
  const rounded = Math.round(amount);
  const isNegative = rounded < 0;
  const absStr = Math.abs(rounded).toString();

  if (absStr.length <= 3) {
    return `${isNegative ? '-' : ''}₹${absStr}`;
  }

  const lastThree = absStr.slice(-3);
  const remaining = absStr.slice(0, -3);
  const formattedRemaining = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',');

  return `${isNegative ? '-' : ''}₹${formattedRemaining},${lastThree}`;
}

/**
 * Formats monthly shoot spend cleanly in Indian Lakhs (e.g., ₹0.50 Lakhs, ₹5.00 Lakhs, ₹50.00 Lakhs).
 */
export function formatInLakhs(amount: number): string {
  const lakhs = amount / 100_000;
  const formatted = lakhs.toFixed(2);
  const unit = formatted === '1.00' ? 'Lakh' : 'Lakhs';
  return `₹${formatted} ${unit}`;
}

/**
 * Formats rupee totals in clean Indian Lakh / Crore notation with optional suffix
 * (e.g., "₹48.60 Lakhs / year", "₹1.28 Crores / year", "₹6.73 Lakhs / mo").
 */
export function formatIndianCompact(amount: number, suffix = ''): string {
  const absVal = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  if (absVal >= 10_000_000) {
    const crores = absVal / 10_000_000;
    const formatted = crores.toFixed(2);
    const unit = formatted === '1.00' ? 'Crore' : 'Crores';
    return `${sign}₹${formatted} ${unit}${suffix}`;
  }

  if (absVal >= 100_000) {
    const lakhs = absVal / 100_000;
    const formatted = lakhs.toFixed(2);
    const unit = formatted === '1.00' ? 'Lakh' : 'Lakhs';
    return `${sign}₹${formatted} ${unit}${suffix}`;
  }

  return `${formatINR(amount)}${suffix}`;
}
