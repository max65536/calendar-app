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
