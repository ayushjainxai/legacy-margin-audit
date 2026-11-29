import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AUDIT_CONSTANTS,
  INDUSTRIES,
  calculateMarginAudit,
  formatINR,
  formatInLakhs,
  formatIndianCompact,
} from './auditEngine';

test('formatINR uses strict Indian comma grouping', () => {
  assert.equal(formatINR(50000), '₹50,000');
  assert.equal(formatINR(500000), '₹5,00,000');
  assert.equal(formatINR(5000000), '₹50,00,000');
});

test('formatInLakhs formats spend range cleanly in Lakhs', () => {
  assert.equal(formatInLakhs(50_000), '₹0.50 Lakhs');
  assert.equal(formatInLakhs(100_000), '₹1.00 Lakh');
  assert.equal(formatInLakhs(500_000), '₹5.00 Lakhs');
  assert.equal(formatInLakhs(5_000_000), '₹50.00 Lakhs');
});

test('formatIndianCompact formats Lakhs and Crores with spaced suffix', () => {
  assert.equal(formatIndianCompact(85_000, ' / mo'), '₹85,000 / mo');
  assert.equal(formatIndianCompact(4_860_000, ' / year'), '₹48.60 Lakhs / year');
  assert.equal(formatIndianCompact(10_000_000, ' / year'), '₹1.00 Crore / year');
  assert.equal(formatIndianCompact(12_800_000, ' / year'), '₹1.28 Crores / year');
});

test('calculateMarginAudit follows exact deterministic formulas', () => {
  const results = calculateMarginAudit({
    industry: 'manufacturing',
    headcount: 40,
    weeklyManualHours: 10,
    monthlyShootSpend: 500_000,
  });

  const expectedPaperwork = 40 * 10 * AUDIT_CONSTANTS.WEEKS_PER_MONTH * 450 * 0.72;
  const expectedShoot = 500_000 * 0.78;
  const expectedAnnual = (expectedPaperwork + expectedShoot) * 12;

  assert.ok(Math.abs(results.monthlyPaperworkSavings - expectedPaperwork) < 0.001);
  assert.ok(Math.abs(results.monthlyShootSavings - expectedShoot) < 0.001);
  assert.ok(Math.abs(results.totalAnnualSavings - expectedAnnual) < 0.001);
});

test('calculateMarginAudit clamps out-of-range inputs cleanly', () => {
  const minRes = calculateMarginAudit({
    industry: 'jewellery',
    headcount: 1,
    weeklyManualHours: 0,
    monthlyShootSpend: 100,
  });
  assert.ok(Math.abs(minRes.monthlyPaperworkSavings - 5 * 2 * 4.33 * 450 * 0.72) < 0.001);
  assert.ok(Math.abs(minRes.monthlyShootSavings - 50_000 * 0.78) < 0.001);

  const maxRes = calculateMarginAudit({
    industry: 'trade',
    headcount: 500,
    weeklyManualHours: 99,
    monthlyShootSpend: 90_000_000,
  });
  assert.ok(Math.abs(maxRes.monthlyPaperworkSavings - 250 * 30 * 4.33 * 450 * 0.72) < 0.001);
  assert.ok(Math.abs(maxRes.monthlyShootSavings - 5_000_000 * 0.78) < 0.001);
});

test('every industry has exactly 3 concise automation bullets under 10 words each', () => {
  assert.equal(INDUSTRIES.length, 4);
  for (const ind of INDUSTRIES) {
    assert.equal(ind.automations.length, 3);
    for (const bullet of ind.automations) {
      const wordCount = bullet.trim().split(/\s+/).length;
      assert.ok(
        wordCount < 10,
        `Bullet "${bullet}" has ${wordCount} words (must be under 10)`
      );
    }
  }
});
