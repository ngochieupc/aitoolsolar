// IRR thật — lãi suất r sao cho NPV dòng tiền ròng = 0, giải bằng phương pháp chia đôi.
// cashFlows[0] là dòng tiền năm 0 (thường là -vốn đầu tư). Trả null khi không giải được
// (NPV không đổi dấu trong khoảng tìm kiếm) — giao diện hiển thị "—" thay vì số sai.
export function calculateIRR(cashFlows: number[]): number | null {
  if (cashFlows.length < 2 || cashFlows[0] >= 0) return null;
  const npv = (r: number) => cashFlows.reduce((s, cf, i) => s + cf / Math.pow(1 + r, i), 0);
  let lo = -0.9;
  let hi = 10;
  let flo = npv(lo);
  if (flo * npv(hi) > 0) return null;
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const fm = npv(mid);
    if (Math.abs(fm) < 1e-6) return mid * 100;
    if (flo * fm < 0) hi = mid;
    else {
      lo = mid;
      flo = fm;
    }
  }
  return ((lo + hi) / 2) * 100;
}
