import React, { useMemo } from 'react';
import { BatteryCharging, CalendarClock, RefreshCw, ShieldAlert, Sliders } from 'lucide-react';
import {
  BATTERY_CHEMISTRIES,
  DISCHARGE_PROFILES,
  BatteryChemistryId,
  BatteryLifecycleResult,
  DischargeProfileId,
  compareDischargeProfiles,
} from '../data/batteryLifecycle';

interface BatteryLifecycleSectionProps {
  hasBattery: boolean;
  batteryChemistry: BatteryChemistryId;
  onChangeChemistry: (id: BatteryChemistryId) => void;
  dischargeProfile: DischargeProfileId;
  onChangeDischargeProfile: (id: DischargeProfileId, recommendedDod?: number, recommendedCRate?: number) => void;
  customCyclesPerDay: number;
  onChangeCustomCyclesPerDay: (val: number) => void;
  batteryCapacity: number;
  batteryDod: number;
  batteryEfficiency: number;
  batteryCRate: number;
  batteryCostPerKwh: number;
  tempAvg: number;
  dailyKwhBattery: number;
  includeBatteryReplacement: boolean;
  onToggleIncludeReplacement: (val: boolean) => void;
  batteryPriceTrend: number;
  onChangeBatteryPriceTrend: (val: number) => void;
  lifecycle: BatteryLifecycleResult;
  netProfitWithoutReplacement25y: number;
  netProfitWithReplacement25y: number;
}

export default function BatteryLifecycleSection({
  hasBattery,
  batteryChemistry,
  onChangeChemistry,
  dischargeProfile,
  onChangeDischargeProfile,
  customCyclesPerDay,
  onChangeCustomCyclesPerDay,
  batteryCapacity,
  batteryDod,
  batteryEfficiency,
  batteryCRate,
  batteryCostPerKwh,
  tempAvg,
  dailyKwhBattery,
  includeBatteryReplacement,
  onToggleIncludeReplacement,
  batteryPriceTrend,
  onChangeBatteryPriceTrend,
  lifecycle,
  netProfitWithoutReplacement25y,
  netProfitWithReplacement25y,
}: BatteryLifecycleSectionProps) {
  const comparisonRows = useMemo(
    () =>
      compareDischargeProfiles({
        chemistryId: batteryChemistry,
        batteryCapacity,
        batteryEfficiency,
        batteryCostPerKwh,
        tempAvg,
        dailyKwhBattery,
        batteryPriceTrend,
      }),
    [
      batteryChemistry,
      batteryCapacity,
      batteryEfficiency,
      batteryCostPerKwh,
      tempAvg,
      dailyKwhBattery,
      batteryPriceTrend,
    ]
  );

  const activeChem = lifecycle.chemistry;
  const replacementDiffVnd = netProfitWithoutReplacement25y - netProfitWithReplacement25y;

  return (
    <div className="mt-6 pt-5 border-t border-slate-200 space-y-5">
      {/* Section Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-slate-900 font-bold text-[13px]">
            <BatteryCharging size={16} className="text-purple-600" />
            <span>Tính toán chu kỳ sạc-xả (Cycle Life) & Dự báo thay thế pin</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            {activeChem.shortName} · Định mức {activeChem.ratedCyclesAtRefDod.toLocaleString('vi-VN')} chu kỳ @ {activeChem.refDod}% DoD · Nhiệt độ môi trường {tempAvg}°C
          </p>
        </div>

        <label className="inline-flex items-center gap-2 text-[11px] font-semibold text-slate-700 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={includeBatteryReplacement}
            onChange={(e) => onToggleIncludeReplacement(e.target.checked)}
            disabled={!hasBattery}
            className="w-4 h-4 accent-purple-600 rounded cursor-pointer"
          />
          <span>Tính chi phí thay pin vào báo cáo 25 năm</span>
        </label>
      </div>

      {/* Chemistry & Replacement Cost Trend Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="fg mb-0">
          <label className="text-[11px] font-bold text-slate-700">Công nghệ Pin / Ắc quy lưu trữ</label>
          <select
            value={batteryChemistry}
            onChange={(e) => onChangeChemistry(e.target.value as BatteryChemistryId)}
            className="input-focus-ring"
          >
            {BATTERY_CHEMISTRIES.map((chem) => (
              <option key={chem.id} value={chem.id}>
                {chem.name}
              </option>
            ))}
          </select>
          <p className="text-[10px] text-slate-500 mt-1">{activeChem.description}</p>
        </div>

        <div className="fg mb-0">
          <label className="text-[11px] font-bold text-slate-700">
            Xu hướng giá pin khi thay thế (%/năm)
          </label>
          <div className="flex items-center gap-2">
            <select
              value={[0, -2, -3, -5].includes(batteryPriceTrend) ? batteryPriceTrend : 'custom'}
              onChange={(e) => {
                if (e.target.value !== 'custom') {
                  onChangeBatteryPriceTrend(Number(e.target.value));
                }
              }}
              className="input-focus-ring flex-1"
            >
              <option value={-2}>Giảm 2%/năm (Thực tế BESS)</option>
              <option value={-3}>Giảm 3%/năm (Công nghệ mới)</option>
              <option value={-5}>Giảm 5%/năm (Kịch bản lạc quan)</option>
              <option value={0}>0%/năm (Giữ nguyên giá hiện tại)</option>
              <option value="custom">Tùy chỉnh ({batteryPriceTrend}%/năm)</option>
            </select>
            <input
              type="number"
              step="0.5"
              min="-15"
              max="15"
              value={batteryPriceTrend}
              onChange={(e) => onChangeBatteryPriceTrend(Number(e.target.value))}
              className="w-20 text-right tabular-nums"
              aria-label="Tỷ lệ thay đổi giá pin mỗi năm (%)"
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1">
            Ước tính chi phí thay thế tại mốc dự báo (giá pin Lithium có xu hướng giảm theo thời gian).
          </p>
        </div>
      </div>

      {/* Daily Discharge Profile Selector */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
            <Sliders size={13} className="text-purple-600" />
            Cấu hình xả điện hàng ngày
          </span>
          {lifecycle.solarActualFecPerDay > 0 && (
            <span className="text-[10px] text-slate-500 tabular-nums">
              Tỷ lệ nạp từ PV hiện tại: ~{lifecycle.solarActualFecPerDay.toFixed(2)} chu kỳ/ngày
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
          {DISCHARGE_PROFILES.map((prof) => {
            const isActive = dischargeProfile === prof.id;
            return (
              <button
                key={prof.id}
                type="button"
                onClick={() =>
                  onChangeDischargeProfile(
                    prof.id,
                    prof.id === 'custom'
                      ? undefined
                      : batteryChemistry === 'gel_agm'
                      ? Math.min(prof.recommendedDod, 55)
                      : prof.recommendedDod,
                    prof.id === 'custom' ? undefined : prof.recommendedCRate
                  )
                }
                className={`px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-white text-purple-800 shadow-sm border border-purple-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60 border border-transparent'
                }`}
              >
                <div className="truncate font-bold">{prof.shortName}</div>
                <div className="text-[10px] text-slate-500 tabular-nums mt-0.5">
                  {prof.id === 'custom'
                    ? `${customCyclesPerDay.toFixed(2)} ck/ngày`
                    : `${prof.dailyCyclesBase.toFixed(2)} ck/ngày · ${
                        batteryChemistry === 'gel_agm'
                          ? Math.min(prof.recommendedDod, 55)
                          : prof.recommendedDod
                      }% DoD`}
                </div>
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-600">{lifecycle.profile.usageDescription}</p>

        {dischargeProfile === 'custom' && (
          <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <label className="text-[11px] font-semibold text-slate-700 whitespace-nowrap">
              Số chu kỳ sạc-xả/ngày:
            </label>
            <input
              type="number"
              min="0.1"
              max="3.5"
              step="0.05"
              value={customCyclesPerDay}
              onChange={(e) =>
                onChangeCustomCyclesPerDay(Math.max(0.05, Math.min(4, Number(e.target.value) || 0.1)))
              }
              className="w-24 px-2.5 py-1.5 text-[12px] font-bold tabular-nums bg-white border border-slate-300 rounded-lg"
            />
            {lifecycle.solarActualFecPerDay > 0 && (
              <button
                type="button"
                onClick={() =>
                  onChangeCustomCyclesPerDay(
                    Number(Math.max(0.1, lifecycle.solarActualFecPerDay).toFixed(2))
                  )
                }
                className="px-3 py-1.5 text-[11px] font-semibold bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-200 transition-colors cursor-pointer"
              >
                Đồng bộ theo PV thực tế ({lifecycle.solarActualFecPerDay.toFixed(2)} ck/ngày)
              </button>
            )}
          </div>
        )}
      </div>

      {/* 4 Key Lifecycle Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] font-semibold text-slate-500">Tổng chu kỳ bền (80% SOH)</div>
          <div className="text-base font-black text-slate-900 tabular-nums mt-0.5">
            {lifecycle.maxCyclesForConfig.toLocaleString('vi-VN')} <span className="text-[10px] font-semibold">chu kỳ</span>
          </div>
          <div className="text-[10px] text-slate-500 tabular-nums mt-0.5">
            DoD {batteryDod}% · Xả {batteryCRate}C
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] font-semibold text-slate-500">Chu kỳ vận hành / năm</div>
          <div className="text-base font-black text-purple-700 tabular-nums mt-0.5">
            {lifecycle.annualCycles.toLocaleString('vi-VN')} <span className="text-[10px] font-semibold">chu kỳ/năm</span>
          </div>
          <div className="text-[10px] text-slate-500 tabular-nums mt-0.5">
            {lifecycle.effectiveDailyCycles.toFixed(2)} chu kỳ/ngày × 365 ngày
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
            <CalendarClock size={12} className="text-amber-600" />
            Dự báo thời điểm thay pin
          </div>
          <div className="text-base font-black text-amber-700 tabular-nums mt-0.5">
            {lifecycle.estimatedLifeYears.toFixed(1)} <span className="text-[10px] font-semibold">năm/lần</span>
          </div>
          <div className="text-[10px] text-slate-600 mt-0.5">
            {lifecycle.limitingFactor === 'cycles'
              ? `Giới hạn chu kỳ (${lifecycle.cycleLifeYears.toFixed(1)} năm)`
              : `Giới hạn tuổi lịch (${lifecycle.calendarLifeYears.toFixed(1)} năm)`}
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <div className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
            <RefreshCw size={12} className="text-red-600" />
            Thay thế trong 25 năm
          </div>
          <div className="text-base font-black text-red-700 tabular-nums mt-0.5">
            {lifecycle.replacementCount25y} lần{' '}
            <span className="text-[11px] font-bold">
              ({Math.round(lifecycle.totalReplacementCost25y / 1e6).toLocaleString('vi-VN')} tr)
            </span>
          </div>
          <div className="text-[10px] text-slate-600 tabular-nums mt-0.5">
            {lifecycle.replacementYears.length > 0
              ? `Mốc thay: Năm ${lifecycle.replacementYears.join(', Năm ')}`
              : 'Không cần thay trong 25 năm'}
          </div>
        </div>
      </div>

      {/* Comparison Across Daily Discharge Configurations */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold text-slate-800">
            So sánh tuổi thọ & số năm thay pin theo cấu hình xả hàng ngày ({activeChem.shortName})
          </span>
          <span className="text-[10px] text-slate-500">
            Bấm Chọn để áp dụng nhanh vào dòng tiền 25 năm
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
          <table className="w-full text-left border-collapse text-[11px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <th className="py-2 px-3 font-bold">Cấu hình xả hàng ngày</th>
                <th className="py-2 px-2.5 text-right font-bold">DoD · C-Rate</th>
                <th className="py-2 px-2.5 text-right font-bold">Chu kỳ/năm</th>
                <th className="py-2 px-2.5 text-right font-bold">Chu kỳ bền</th>
                <th className="py-2 px-2.5 text-right font-bold">Tuổi thọ dự kiến</th>
                <th className="py-2 px-2.5 text-right font-bold">Mốc thay (25 năm)</th>
                <th className="py-2 px-2.5 text-right font-bold">Chi phí thay</th>
                <th className="py-2 px-2.5 text-right font-bold">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => {
                const isSelected = dischargeProfile === row.profile.id;
                return (
                  <tr
                    key={row.profile.id}
                    className={`border-b border-slate-100 last:border-none transition-colors ${
                      isSelected ? 'bg-purple-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="py-2 px-3 font-semibold text-slate-900">
                      <div>{row.profile.shortName}</div>
                      <div className="text-[10px] font-normal text-slate-500">
                        {row.dailyCycles.toFixed(2)} chu kỳ/ngày
                      </div>
                    </td>
                    <td className="py-2 px-2.5 text-right tabular-nums text-slate-700">
                      {row.dod}% · {row.cRate}C
                    </td>
                    <td className="py-2 px-2.5 text-right tabular-nums text-slate-700">
                      {row.annualCycles.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-2 px-2.5 text-right tabular-nums text-slate-700">
                      {row.maxCycles.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-2 px-2.5 text-right tabular-nums font-bold text-slate-900">
                      {row.estimatedLifeYears.toFixed(1)} năm
                      <span className="block text-[9px] font-normal text-slate-500">
                        {row.limitingFactor === 'cycles' ? 'Theo chu kỳ' : 'Theo tuổi lịch'}
                      </span>
                    </td>
                    <td className="py-2 px-2.5 text-right tabular-nums text-slate-700">
                      {row.replacementYears.length > 0
                        ? `${row.replacementYears.length} lần (N${row.replacementYears.join(', N')})`
                        : '0 lần'}
                    </td>
                    <td className="py-2 px-2.5 text-right tabular-nums font-semibold text-red-700">
                      {Math.round(row.totalReplacementCost25y).toLocaleString('vi-VN')} đ
                    </td>
                    <td className="py-2 px-2.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          onChangeDischargeProfile(row.profile.id, row.dod, row.cRate)
                        }
                        className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-purple-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-purple-100 hover:text-purple-800'
                        }`}
                      >
                        {isSelected ? 'Đang chọn' : 'Áp dụng'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Long-Term Financial Impact Summary */}
      {lifecycle.replacementCount25y > 0 && (
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-[11px]">
          <div className="flex items-start gap-2 max-w-xl">
            <ShieldAlert size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-slate-700 leading-relaxed">
              <strong className="text-slate-900">Tác động tài chính dài hạn:</strong>{' '}
              Với cấu hình <strong>{lifecycle.profile.shortName}</strong> ({batteryDod}% DoD), pin cần thay{' '}
              <strong>{lifecycle.replacementCount25y} lần</strong> vào{' '}
              <strong>Năm {lifecycle.replacementYears.join(' và Năm ')}</strong>. Lợi nhuận ròng 25 năm điều chỉnh từ{' '}
              <span className="tabular-nums font-semibold text-slate-900">
                {Math.round(netProfitWithoutReplacement25y / 1e6).toLocaleString('vi-VN')} triệu
              </span>{' '}
              xuống{' '}
              <span className="tabular-nums font-bold text-emerald-700">
                {Math.round(netProfitWithReplacement25y / 1e6).toLocaleString('vi-VN')} triệu đ
              </span>{' '}
              (chênh lệch{' '}
              <span className="tabular-nums font-semibold text-red-700">
                -{Math.round(replacementDiffVnd / 1e6).toLocaleString('vi-VN')} triệu đ
              </span>
              ).
            </div>
          </div>
          <div className="text-right tabular-nums">
            <div className="text-[10px] text-slate-500">Độ khỏe pin (SOH) cuối năm 25</div>
            <div className="text-sm font-black text-purple-800">~{lifecycle.estimatedSohAtYear25}%</div>
          </div>
        </div>
      )}
    </div>
  );
}
