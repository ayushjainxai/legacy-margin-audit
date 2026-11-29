import { ArrowUpRight, Check } from 'lucide-react';
import {
  INDUSTRY_MAP,
  NEWSLETTER_URL,
  type AuditInputs,
  type AuditResults,
  formatIndianCompact,
} from '../utils/auditEngine';
import { AnimatedRupee } from './AnimatedRupee';

interface ExecutiveDashboardProps {
  inputs: AuditInputs;
  results: AuditResults;
}

export function ExecutiveDashboard({
  inputs,
  results,
}: ExecutiveDashboardProps) {
  const industry = INDUSTRY_MAP[inputs.industry];

  return (
    <section
      aria-labelledby="savings-heading"
      className="h-full bg-[#F8F9FA] border border-[#E0E2E7] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between gap-7"
    >
      <div className="space-y-6">
        <h2
          id="savings-heading"
          className="font-display text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#202124]"
        >
          Annual Margin You Can Save
        </h2>

        {/* 1. Google-style Hero Summary Card */}
        <div className="bg-[#F1F3F4] border border-[#E0E2E7] rounded-[20px] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-medium text-[#5F6368]">
              Estimated Total Annual Savings
            </span>
            <span className="inline-flex items-center rounded-full bg-[#E6F4EA] text-[#137333] px-3 py-1 text-xs font-semibold tabular-nums-strict">
              <AnimatedRupee
                value={results.totalMonthlySavings}
                formatter={(v) => formatIndianCompact(v, ' / mo')}
              />
            </span>
          </div>

          <div
            data-testid="annual-margin-saved"
            className="font-display text-[26px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[#202124] whitespace-nowrap"
          >
            <AnimatedRupee
              value={results.totalAnnualSavings}
              formatter={(v) => formatIndianCompact(v, ' / year')}
            />
          </div>
        </div>

        {/* 2. Two Simple 1-Line Monthly Breakdown Rows */}
        <div className="divide-y divide-[#E0E2E7] bg-[#FFFFFF] border border-[#E0E2E7] rounded-[18px] px-5">
          <div className="py-4 flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[#202124]">
              Back-Office AI Savings
            </span>
            <span
              data-testid="monthly-paperwork-savings"
              className="inline-flex items-center rounded-full bg-[#E6F4EA] text-[#137333] px-3.5 py-1 text-xs sm:text-sm font-semibold tabular-nums-strict whitespace-nowrap shrink-0"
            >
              <AnimatedRupee
                value={results.monthlyPaperworkSavings}
                formatter={(v) => formatIndianCompact(v, ' / mo')}
              />
            </span>
          </div>

          <div className="py-4 flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-[#202124]">
              Campaign Shoot Savings
            </span>
            <span
              data-testid="monthly-shoot-savings"
              className="inline-flex items-center rounded-full bg-[#E6F4EA] text-[#137333] px-3.5 py-1 text-xs sm:text-sm font-semibold tabular-nums-strict whitespace-nowrap shrink-0"
            >
              <AnimatedRupee
                value={results.monthlyShootSavings}
                formatter={(v) => formatIndianCompact(v, ' / mo')}
              />
            </span>
          </div>
        </div>

        {/* 3. Maximum 3 Ultra-Short Automation Bullets */}
        <div>
          <p className="text-xs font-medium text-[#5F6368] mb-3">
            What to automate first ({industry.label})
          </p>
          <ul className="space-y-2.5" data-testid="automation-bullets">
            {industry.automations.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-[#202124] leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 w-5 h-5 rounded-full bg-[#E6F4EA] text-[#137333] inline-flex items-center justify-center shrink-0"
                >
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4. Pill-Shaped Official Google Blue CTA Button */}
      <a
        href={NEWSLETTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[48px] px-6 py-3 rounded-full bg-[#1A73E8] hover:bg-[#1765CC] active:scale-[0.99] text-[#FFFFFF] text-sm font-medium inline-flex items-center justify-center gap-2 shadow-[0_1px_2px_rgba(26,115,232,0.3)] hover:shadow-[0_2px_6px_rgba(26,115,232,0.35)] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8]"
      >
        <span>Read Weekly AI Breakdowns</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </section>
  );
}
