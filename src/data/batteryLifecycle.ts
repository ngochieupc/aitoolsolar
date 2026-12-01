export type BatteryChemistryId = 'lfp' | 'lfp_pro' | 'nmc' | 'gel_agm';

export type DischargeProfileId =
  | 'backup_only'
  | 'evening_only'
  | 'peak_shaving'
  | 'heavy_offgrid'
  | 'custom';

export interface BatteryChemistrySpec {
  id: BatteryChemistryId;
  name: string;
  shortName: string;
  ratedCyclesAtRefDod: number;
  refDod: number;
  dodExponent: number;
  maxCalendarYears: number;
  recommendedDod: number;
  typicalEfficiency: number;
  typicalCostPerKwh: number;
  eolRetentionPercent: number;
  description: string;
}

export interface DischargeProfileSpec {
  id: DischargeProfileId;
  name: string;
  shortName: string;
  dailyCyclesBase: number;
  recommendedDod: number;
  recommendedCRate: number;
  stressFactor: number;
  usageDescription: string;
}

export interface BatteryReplacementEvent {
  year: number;
  costVnd: number;
}

export interface BatteryLifecycleResult {
  chemistry: BatteryChemistrySpec;
  profile: DischargeProfileSpec;
  usableCapacityKwh: number;
  effectiveDailyCycles: number;
  annualCycles: number;
  maxCyclesForConfig: number;
  cycleLifeYears: number;
  calendarLifeYears: number;
  estimatedLifeYears: number;
  limitingFactor: 'cycles' | 'calendar';
  replacementIntervalYears: number;
  replacementEvents: BatteryReplacementEvent[];
  replacementYears: number[];
  replacementCount25y: number;
  totalReplacementCost25y: number;
  solarActualFecPerDay: number;
  estimatedSohAtYear25: number;
}

export interface DischargeProfileComparisonRow {
  profile: DischargeProfileSpec;
  dod: number;
  cRate: number;
  dailyCycles: number;
  annualCycles: number;
  maxCycles: number;
  estimatedLifeYears: number;
  limitingFactor: 'cycles' | 'calendar';
  replacementYears: number[];
  totalReplacementCost25y: number;
}

export const BATTERY_CHEMISTRIES: BatteryChemistrySpec[] = [
  {
    id: 'lfp',
    name: 'Lithium LiFePO₄ (LFP Chuẩn Solar)',
    shortName: 'LFP Chuẩn',
    ratedCyclesAtRefDod: 6000,
    refDod: 80,
    dodExponent: 0.72,
    maxCalendarYears: 14,
    recommendedDod: 80,
    typicalEfficiency: 95,
    typicalCostPerKwh: 5.5,
    eolRetentionPercent: 80,
    description: 'An toàn nhiệt cao, phổ biến cho hệ dân dụng & hybrid (6.000 chu kỳ @ 80% DoD).',
  },
  {
    id: 'lfp_pro',
    name: 'Lithium LFP Cao cấp (HV / LUNA / BYD)',
    shortName: 'LFP Cao cấp',
    ratedCyclesAtRefDod: 8000,
    refDod: 85,
    dodExponent: 0.68,
    maxCalendarYears: 16,
    recommendedDod: 90,
    typicalEfficiency: 96,
    typicalCostPerKwh: 7.2,
    eolRetentionPercent: 80,
    description: 'Cell A-grade điện áp cao, độ bền vượt trội (8.000 chu kỳ @ 85% DoD).',
  },
  {
    id: 'nmc',
    name: 'Lithium NMC (Mật độ năng lượng cao)',
    shortName: 'Lithium NMC',
    ratedCyclesAtRefDod: 3500,
    refDod: 80,
    dodExponent: 0.88,
    maxCalendarYears: 11,
    recommendedDod: 80,
    typicalEfficiency: 94,
    typicalCostPerKwh: 6.0,
    eolRetentionPercent: 80,
    description: 'Nhỏ gọn, dòng xả tốt nhưng chu kỳ bền thấp hơn LFP (3.500 chu kỳ @ 80% DoD).',
  },
  {
    id: 'gel_agm',
    name: 'Ắc quy Chì-Axit / Gel Deep Cycle',
    shortName: 'Ắc quy Gel/AGM',
    ratedCyclesAtRefDod: 1200,
    refDod: 50,
    dodExponent: 1.35,
    maxCalendarYears: 5.5,
    recommendedDod: 50,
    typicalEfficiency: 85,
    typicalCostPerKwh: 3.2,
    eolRetentionPercent: 80,
    description: 'Chi phí ban đầu thấp nhưng nhạy cảm với xả sâu & nhiệt độ cao (1.200 chu kỳ @ 50% DoD).',
  },
];

export const DISCHARGE_PROFILES: DischargeProfileSpec[] = [
  {
    id: 'backup_only',
    name: 'Dự phòng mất điện (UPS / Ít xả)',
    shortName: 'Dự phòng UPS',
    dailyCyclesBase: 0.25,
    recommendedDod: 40,
    recommendedCRate: 0.2,
    stressFactor: 0.95,
    usageDescription: 'Chủ yếu giữ nổi 90–100% SoC, chỉ xả khi mất điện lưới hoặc cuối tuần (~91 chu kỳ/năm).',
  },
  {
    id: 'evening_only',
    name: 'Xả 1 lần buổi tối (Hộ gia đình)',
    shortName: '1 lần / ngày',
    dailyCyclesBase: 1.0,
    recommendedDod: 80,
    recommendedCRate: 0.5,
    stressFactor: 1.0,
    usageDescription: 'Sạc đầy ban ngày từ Solar, xả ổn định phục vụ tải sinh hoạt buổi tối (365 chu kỳ/năm).',
  },
  {
    id: 'peak_shaving',
    name: 'Cắt đỉnh 2 khung cao điểm (SX / KD)',
    shortName: 'Cắt đỉnh 2 lần',
    dailyCyclesBase: 1.45,
    recommendedDod: 80,
    recommendedCRate: 0.5,
    stressFactor: 1.08,
    usageDescription: 'Nạp-xả 2 lượt/ngày cho giờ cao điểm EVN (09h30–11h30 & 17h–20h, ~529 chu kỳ/năm).',
  },
  {
    id: 'heavy_offgrid',
    name: 'Tối đa tự dùng / Off-grid (Xả sâu)',
    shortName: 'Xả sâu Off-grid',
    dailyCyclesBase: 1.25,
    recommendedDod: 90,
    recommendedCRate: 1.0,
    stressFactor: 1.12,
    usageDescription: 'Khai thác công suất xả lớn liên tục cả ngày lẫn đêm (~456 chu kỳ/năm).',
  },
  {
    id: 'custom',
    name: 'Tùy chỉnh chu kỳ hàng ngày',
    shortName: 'Tùy chỉnh',
    dailyCyclesBase: 1.0,
    recommendedDod: 80,
    recommendedCRate: 0.5,
    stressFactor: 1.0,
    usageDescription: 'Nhập trực tiếp số chu kỳ sạc-xả tương đương mỗi ngày theo nhu cầu thực tế.',
  },
];

export interface CalculateBatteryLifecycleInput {
  chemistryId: BatteryChemistryId;
  dischargeProfileId: DischargeProfileId;
  batteryCapacity: number;
  batteryDod: number;
  batteryEfficiency: number;
  batteryCRate: number;
  batteryCostPerKwh: number;
  tempAvg: number;
  dailyKwhBattery: number;
  customCyclesPerDay?: number;
  batteryPriceTrend?: number;
}

export function getChemistrySpec(id: BatteryChemistryId): BatteryChemistrySpec {
  return BATTERY_CHEMISTRIES.find((c) => c.id === id) || BATTERY_CHEMISTRIES[0];
}

export function getDischargeProfileSpec(id: DischargeProfileId): DischargeProfileSpec {
  return DISCHARGE_PROFILES.find((p) => p.id === id) || DISCHARGE_PROFILES[1];
}

export function calculateBatteryLifecycle(
  input: CalculateBatteryLifecycleInput
): BatteryLifecycleResult {
  const chemistry = getChemistrySpec(input.chemistryId);
  const profile = getDischargeProfileSpec(input.dischargeProfileId);

  const safeCapacity = Math.max(0, input.batteryCapacity);
  const safeDod = Math.max(15, Math.min(100, input.batteryDod));
  const safeEff = Math.max(50, Math.min(100, input.batteryEfficiency));
  const safeCRate = Math.max(0.1, input.batteryCRate);
  const usableCapacityKwh = safeCapacity * (safeDod / 100) * (safeEff / 100);

  // C-rate aging multiplier: gentle 0.2C preserves life; 1.0C creates thermal & SEI stress
  const cRateFactor =
    safeCRate <= 0.5
      ? 1 + (0.5 - safeCRate) * 0.2
      : Math.max(0.75, 1 - (safeCRate - 0.5) * 0.28);

  // Ambient temperature penalty above 25°C
  const tempDelta = Math.max(0, input.tempAvg - 25);
  const tempCycleFactor =
    chemistry.id === 'gel_agm'
      ? Math.max(0.45, 1 - tempDelta * 0.025)
      : Math.max(0.65, 1 - tempDelta * 0.012);
  const tempCalendarFactor =
    chemistry.id === 'gel_agm'
      ? Math.max(0.5, 1 - tempDelta * 0.022)
      : Math.max(0.68, 1 - tempDelta * 0.01);

  // DoD power-law curve bounded for shallow cycles
  const rawDodScale = Math.pow(chemistry.refDod / safeDod, chemistry.dodExponent);
  const boundedDodScale = Math.min(1.75, Math.max(0.28, rawDodScale));

  const maxCyclesForConfig = Math.max(
    150,
    Math.round(
      (chemistry.ratedCyclesAtRefDod * boundedDodScale * cRateFactor * tempCycleFactor) /
        profile.stressFactor
    )
  );

  const effectiveDailyCycles =
    input.dischargeProfileId === 'custom'
      ? Math.max(0.05, Math.min(4, input.customCyclesPerDay ?? 1.0))
      : profile.dailyCyclesBase;

  const annualCycles = Math.max(1, Math.round(effectiveDailyCycles * 365));
  const cycleLifeYears = maxCyclesForConfig / annualCycles;
  const calendarLifeYears = chemistry.maxCalendarYears * tempCalendarFactor;
  const estimatedLifeYears = Math.min(cycleLifeYears, calendarLifeYears);
  const limitingFactor: 'cycles' | 'calendar' =
    cycleLifeYears <= calendarLifeYears ? 'cycles' : 'calendar';

  const replacementIntervalYears = Math.max(2, Math.round(estimatedLifeYears));
  const initialBatteryCostVnd = safeCapacity * Math.max(0, input.batteryCostPerKwh) * 1e6;
  const priceTrendRate = (input.batteryPriceTrend ?? -2) / 100;

  const replacementYears: number[] = [];
  const replacementEvents: BatteryReplacementEvent[] = [];

  if (safeCapacity > 0 && replacementIntervalYears < 25) {
    for (let yr = replacementIntervalYears; yr < 25; yr += replacementIntervalYears) {
      replacementYears.push(yr);
      const projectedCost = Math.max(
        0,
        initialBatteryCostVnd * Math.pow(1 + priceTrendRate, yr)
      );
      replacementEvents.push({ year: yr, costVnd: projectedCost });
    }
  }

  const totalReplacementCost25y = replacementEvents.reduce((sum, ev) => sum + ev.costVnd, 0);
  const solarActualFecPerDay =
    usableCapacityKwh > 0 ? Math.max(0, input.dailyKwhBattery / usableCapacityKwh) : 0;

  const lastReplacementYear =
    replacementYears.length > 0 ? replacementYears[replacementYears.length - 1] : 0;
  const ageAtYear25 = 25 - lastReplacementYear;
  const wearFraction = estimatedLifeYears > 0 ? ageAtYear25 / estimatedLifeYears : 1;
  const estimatedSohAtYear25 = Math.max(
    35,
    Math.min(100, Math.round(100 - wearFraction * (100 - chemistry.eolRetentionPercent)))
  );

  return {
    chemistry,
    profile,
    usableCapacityKwh,
    effectiveDailyCycles,
    annualCycles,
    maxCyclesForConfig,
    cycleLifeYears,
    calendarLifeYears,
    estimatedLifeYears,
    limitingFactor,
    replacementIntervalYears,
    replacementEvents,
    replacementYears,
    replacementCount25y: replacementEvents.length,
    totalReplacementCost25y,
    solarActualFecPerDay,
    estimatedSohAtYear25,
  };
}

export function compareDischargeProfiles(input: {
  chemistryId: BatteryChemistryId;
  batteryCapacity: number;
  batteryEfficiency: number;
  batteryCostPerKwh: number;
  tempAvg: number;
  dailyKwhBattery: number;
  batteryPriceTrend?: number;
}): DischargeProfileComparisonRow[] {
  const chem = getChemistrySpec(input.chemistryId);
  const presetIds: DischargeProfileId[] = [
    'backup_only',
    'evening_only',
    'peak_shaving',
    'heavy_offgrid',
  ];

  return presetIds.map((profileId) => {
    const profile = getDischargeProfileSpec(profileId);
    // For lead-acid Gel/AGM, cap recommended DoD at 65% for realistic non-destructive comparisons unless heavy
    const scenarioDod =
      chem.id === 'gel_agm'
        ? Math.min(profile.recommendedDod, profileId === 'heavy_offgrid' ? 70 : 55)
        : profile.recommendedDod;

    const res = calculateBatteryLifecycle({
      chemistryId: input.chemistryId,
      dischargeProfileId: profileId,
      batteryCapacity: input.batteryCapacity,
      batteryDod: scenarioDod,
      batteryEfficiency: input.batteryEfficiency,
      batteryCRate: profile.recommendedCRate,
      batteryCostPerKwh: input.batteryCostPerKwh,
      tempAvg: input.tempAvg,
      dailyKwhBattery: input.dailyKwhBattery,
      batteryPriceTrend: input.batteryPriceTrend,
    });

    return {
      profile,
      dod: scenarioDod,
      cRate: profile.recommendedCRate,
      dailyCycles: res.effectiveDailyCycles,
      annualCycles: res.annualCycles,
      maxCycles: res.maxCyclesForConfig,
      estimatedLifeYears: res.estimatedLifeYears,
      limitingFactor: res.limitingFactor,
      replacementYears: res.replacementYears,
      totalReplacementCost25y: res.totalReplacementCost25y,
    };
  });
}
