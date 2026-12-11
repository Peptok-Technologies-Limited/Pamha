import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMMERCIAL_PLANS,
  MAU_TIERS,
  estimateMonthlyCost
} from './pricing';

test('COMMERCIAL_PLANS defines Developer, Startup, Growth, and Scale launch tiers accurately', () => {
  assert.equal(COMMERCIAL_PLANS.length, 4);
  const byId = Object.fromEntries(COMMERCIAL_PLANS.map((p) => [p.id, p]));

  assert.equal(byId.developer.monthlyPrice, 0);
  assert.equal(byId.developer.includedCredits, 2000);
  assert.equal(byId.developer.overageRatePer1k, null);

  assert.equal(byId.startup.monthlyPrice, 99);
  assert.equal(byId.startup.includedCredits, 10000);
  assert.equal(byId.startup.overageRatePer1k, 12);

  assert.equal(byId.growth.monthlyPrice, 499);
  assert.equal(byId.growth.includedCredits, 75000);
  assert.equal(byId.growth.overageRatePer1k, 8);
  assert.equal(byId.growth.recommended, true);

  assert.equal(byId.scale.monthlyPrice, 1499);
  assert.equal(byId.scale.includedCredits, 300000);
  assert.equal(byId.scale.overageRatePer1k, 6);
});

test('estimateMonthlyCost computes base, credit overages, and MAU fees accurately', () => {
  // Startup with 12,500 credits (+3 blocks of 1,000 @ $12 = $36) and 1k-5k MAU ($149)
  const startupEstimate = estimateMonthlyCost({
    planId: 'startup',
    monthlyCredits: 12500,
    mauTierId: '1k_to_5k'
  });

  assert.equal(startupEstimate.basePrice, 99);
  assert.equal(startupEstimate.extraCredits, 2500);
  assert.equal(startupEstimate.overageBlocks, 3);
  assert.equal(startupEstimate.overageCost, 36);
  assert.equal(startupEstimate.mauCost, 149);
  assert.equal(startupEstimate.totalEstimatedMonthly, 99 + 36 + 149);

  // Growth with 75,000 credits (no overage) and 20,000 active users (10k-25k MAU = $599)
  const growthEstimate = estimateMonthlyCost({
    planId: 'growth',
    monthlyCredits: 75000,
    mauTierId: '10k_to_25k'
  });
  assert.equal(growthEstimate.overageCost, 0);
  assert.equal(growthEstimate.mauCost, 599);
  assert.equal(growthEstimate.totalEstimatedMonthly, 499 + 599);
});

test('estimateMonthlyCost flags Developer overage and marks >50k MAU as custom', () => {
  const devOver = estimateMonthlyCost({
    planId: 'developer',
    monthlyCredits: 5000,
    mauTierId: 'none'
  });
  assert.equal(devOver.exceedsFreeAllowance, true);
  assert.equal(devOver.overageCost, 0);
  assert.equal(devOver.totalEstimatedMonthly, 0);

  const scaleCustomMau = estimateMonthlyCost({
    planId: 'scale',
    monthlyCredits: 350000,
    mauTierId: 'above_50k'
  });
  assert.equal(scaleCustomMau.mauCustom, true);
  assert.equal(scaleCustomMau.overageBlocks, 50);
  assert.equal(scaleCustomMau.overageCost, 300);
  assert.equal(scaleCustomMau.totalEstimatedMonthly, 1499 + 300);
  assert.equal(MAU_TIERS[MAU_TIERS.length - 1].priceDisplay, 'Custom');
});
