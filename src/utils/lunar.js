// Utilities to convert solar (Gregorian) date to Chinese lunar calendar
// and to format the sexagenary (Gan-Zhi) cycle labels.

export function solarToLunar(date) {
  try {
    const sl = require('solarlunar');
    const y = date.getFullYear();
    const m = date.getMonth() + 1; // 1-based
    const d = date.getDate();
    const info = sl.solar2lunar(y, m, d);
    // Normalize different property names across versions
    const gzYear = info.gzYear || info.ganZhiYear || info.ganzhiYear;
    const gzMonth = info.gzMonth || info.ganZhiMonth || info.ganzhiMonth;
    const gzDay = info.gzDay || info.ganZhiDay || info.ganzhiDay;
    const zodiac = info.animal || info.zodiac;
    const term = info.term || info.solarTerm || info.solarTerms || '';
    const festival = info.festival || info.holiday || '';

    const lunarMonthChinese = info.lMonthChinese || info.lunarMonthChinese;
    const lunarDayChinese = info.lDayChinese || info.lunarDayChinese;

    return {
      ...info,
      gzYear,
      gzMonth,
      gzDay,
      zodiac,
      term,
      festival,
      lunarMonthChinese,
      lunarDayChinese,
      lunarDay: info.lDay || info.lunarDay,
      lunarText: `${info.lYear || info.lunarYear}年${lunarMonthChinese}${lunarDayChinese}`,
    };
  } catch (e) {
    return null; // library not installed yet
  }
}

export function formatGanzhi(lunarInfo) {
  if (!lunarInfo) return '';
  const { gzYear, gzMonth, gzDay } = lunarInfo;
  if (!gzYear || !gzMonth || !gzDay) return '';
  return `${gzYear}年 ${gzMonth}月 ${gzDay}日`;
}

// ---- Gan-Zhi hour calculation helpers (for widgets, etc.) ----
const GAN = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
const ZHI = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];

export function getHourBranchIndex(date) {
  const h = date.getHours();
  return Math.floor((h + 1) / 2) % 12; // 子时: 23:00-00:59
}

export function parseGanIndexFromGanzhi(gz) {
  if (!gz) return null;
  const g = gz[0];
  const idx = GAN.indexOf(g);
  return idx >= 0 ? idx : null;
}

export function getHourStemIndex(dayStemIndex, hourBranchIndex) {
  if (dayStemIndex == null || hourBranchIndex == null) return null;
  return (dayStemIndex * 2 + hourBranchIndex) % 10;
}

export function formatGanzhiHour(date, gzDay) {
  const hb = getHourBranchIndex(date);
  const ds = parseGanIndexFromGanzhi(gzDay);
  const hs = getHourStemIndex(ds, hb);
  if (hs == null) return '';
  return `${GAN[hs]}${ZHI[hb]}`;
}

// Convenience: get all four pillars available from solarlunar + computed hour
export function getGanzhiAll(date) {
  const lunar = solarToLunar(date);
  const gzYear = lunar?.gzYear || '';
  const gzMonth = lunar?.gzMonth || '';
  const gzDay = lunar?.gzDay || '';
  const gzHour = formatGanzhiHour(date, gzDay);
  return { gzYear, gzMonth, gzDay, gzHour };
}
