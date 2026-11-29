import type { CSSProperties } from 'react';
import {
  AUDIT_CONSTANTS,
  INDUSTRIES,
  type AuditInputs,
  type IndustryId,
  formatInLakhs,
} from '../utils/auditEngine';

interface InputModuleProps {
  inputs: AuditInputs;
  onChange: (next: AuditInputs) => void;
}

function getSliderStyle(value: number, min: number, max: number): CSSProperties {
  const pct = ((value - min) / (max - min)) * 100;
  return { '--slider-progress': `${pct}%` } as CSSProperties;
}

export function InputModule({ inputs, onChange }: InputModuleProps) {
  const handleIndustrySelect = (industry: IndustryId) => {
    onChange({ ...inputs, industry });
  };

  return (
    <section
      aria-labelledby="setup-heading"
      className="h-full bg-[#F8F9FA] border border-[#E0E2E7] rounded-[24px] p-6 sm:p-8 flex flex-col justify-between"
    >
      <div>
        <h2
          id="setup-heading"
          className="font-display text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#202124] mb-7"
        >
          Your Current Setup
        </h2>

        <div className="space-y-8">
          {/* 1. Industry Pill Chips */}
          <div>
            <span className="block text-sm font-medium text-[#202124] mb-3">
              Industry
            </span>
            <div
              role="group"
              aria-label="Select industry"
              className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2"
            >
              {INDUSTRIES.map((item) => {
                const isSelected = inputs.industry === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleIndustrySelect(item.id)}
                    className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8] ${
                      isSelected
                        ? 'bg-[#1A73E8] text-[#FFFFFF] border border-[#1A73E8] shadow-[0_1px_2px_rgba(26,115,232,0.3)]'
                        : 'bg-[#FFFFFF] text-[#202124] border border-[#E0E2E7] hover:bg-[#F1F3F4]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Back-Office Staff Count */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <label
                htmlFor="staff-count-slider"
                className="text-sm font-medium text-[#202124]"
              >
                Back-Office Staff Count
              </label>
              <output
                htmlFor="staff-count-slider"
                className="text-base font-semibold text-[#1A73E8] tabular-nums-strict whitespace-nowrap"
              >
                {inputs.headcount} staff
              </output>
            </div>
            <input
              id="staff-count-slider"
              type="range"
              min={AUDIT_CONSTANTS.MIN_HEADCOUNT}
              max={AUDIT_CONSTANTS.MAX_HEADCOUNT}
              step={1}
              value={inputs.headcount}
              style={getSliderStyle(
                inputs.headcount,
                AUDIT_CONSTANTS.MIN_HEADCOUNT,
                AUDIT_CONSTANTS.MAX_HEADCOUNT
              )}
              onChange={(e) =>
                onChange({ ...inputs, headcount: Number(e.target.value) })
              }
              className="m3-slider"
              aria-valuemin={AUDIT_CONSTANTS.MIN_HEADCOUNT}
              aria-valuemax={AUDIT_CONSTANTS.MAX_HEADCOUNT}
              aria-valuenow={inputs.headcount}
              aria-valuetext={`${inputs.headcount} back-office staff`}
            />
            <div className="flex items-center justify-between text-xs text-[#5F6368] tabular-nums-strict mt-0.5">
              <span>5 staff</span>
              <span>250 staff</span>
            </div>
          </div>

          {/* 3. Weekly Paperwork Hours per Staff */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <label
                htmlFor="paperwork-hours-slider"
                className="text-sm font-medium text-[#202124]"
              >
                Weekly Paperwork Hours per Staff
              </label>
              <output
                htmlFor="paperwork-hours-slider"
                className="text-base font-semibold text-[#1A73E8] tabular-nums-strict whitespace-nowrap"
              >
                {inputs.weeklyManualHours} hrs
              </output>
            </div>
            <input
              id="paperwork-hours-slider"
              type="range"
              min={AUDIT_CONSTANTS.MIN_WEEKLY_HOURS}
              max={AUDIT_CONSTANTS.MAX_WEEKLY_HOURS}
              step={1}
              value={inputs.weeklyManualHours}
              style={getSliderStyle(
                inputs.weeklyManualHours,
                AUDIT_CONSTANTS.MIN_WEEKLY_HOURS,
                AUDIT_CONSTANTS.MAX_WEEKLY_HOURS
              )}
              onChange={(e) =>
                onChange({
                  ...inputs,
                  weeklyManualHours: Number(e.target.value),
                })
              }
              className="m3-slider"
              aria-valuemin={AUDIT_CONSTANTS.MIN_WEEKLY_HOURS}
              aria-valuemax={AUDIT_CONSTANTS.MAX_WEEKLY_HOURS}
              aria-valuenow={inputs.weeklyManualHours}
              aria-valuetext={`${inputs.weeklyManualHours} hours per staff per week`}
            />
            <div className="flex items-center justify-between text-xs text-[#5F6368] tabular-nums-strict mt-0.5">
              <span>2 hrs</span>
              <span>30 hrs</span>
            </div>
          </div>

          {/* 4. Monthly Product Shoot Spend */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-2">
              <label
                htmlFor="shoot-spend-slider"
                className="text-sm font-medium text-[#202124]"
              >
                Monthly Product Shoot Spend
              </label>
              <output
                htmlFor="shoot-spend-slider"
                className="text-base font-semibold text-[#1A73E8] tabular-nums-strict whitespace-nowrap"
              >
                {formatInLakhs(inputs.monthlyShootSpend)}
              </output>
            </div>
            <input
              id="shoot-spend-slider"
              type="range"
              min={AUDIT_CONSTANTS.MIN_SHOOT_SPEND}
              max={AUDIT_CONSTANTS.MAX_SHOOT_SPEND}
              step={AUDIT_CONSTANTS.SHOOT_SPEND_STEP}
              value={inputs.monthlyShootSpend}
              style={getSliderStyle(
                inputs.monthlyShootSpend,
                AUDIT_CONSTANTS.MIN_SHOOT_SPEND,
                AUDIT_CONSTANTS.MAX_SHOOT_SPEND
              )}
              onChange={(e) =>
                onChange({
                  ...inputs,
                  monthlyShootSpend: Number(e.target.value),
                })
              }
              className="m3-slider"
              aria-valuemin={AUDIT_CONSTANTS.MIN_SHOOT_SPEND}
              aria-valuemax={AUDIT_CONSTANTS.MAX_SHOOT_SPEND}
              aria-valuenow={inputs.monthlyShootSpend}
              aria-valuetext={`${formatInLakhs(inputs.monthlyShootSpend)} per month`}
            />
            <div className="flex items-center justify-between text-xs text-[#5F6368] tabular-nums-strict mt-0.5">
              <span>₹0.50 Lakhs</span>
              <span>₹50.00 Lakhs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
