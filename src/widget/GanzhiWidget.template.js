/**
 * Template for react-native-android-widget (Plan B)
 *
 * Rename this file to `GanzhiWidget.js` after installing the library:
 *   yarn add react-native-android-widget
 *
 * Then adjust imports according to the library's README.
 * The API below matches the common pattern: register a widget and a task handler.
 */

// Example imports — verify with the library you install
// import { registerWidget, registerWidgetTaskHandler, TextView, Column, Row, AppWidgetManager } from 'react-native-android-widget';
import dayjs from 'dayjs';
import { getGanzhiAll } from '../utils/lunar';

// Example widget registration
// registerWidget('GanzhiWidget', () => {
//   const now = new Date();
//   const { gzYear, gzMonth, gzDay, gzHour } = getGanzhiAll(now);
//   return (
//     <Column style={{ padding: 12, backgroundColor: '#FFFFFF' }}>
//       <TextView textStyle={{ size: 16, bold: true }}>干支</TextView>
//       <TextView>年：{gzYear}</TextView>
//       <TextView>月：{gzMonth}</TextView>
//       <TextView>日：{gzDay}</TextView>
//       <TextView>时：{gzHour}</TextView>
//       <TextView textStyle={{ color: '#64748b', marginTop: 4 }}>
//         {dayjs(now).format('YYYY年M月D日 HH:mm')}
//       </TextView>
//     </Column>
//   );
// });

// Example task handler (periodic or click-triggered refresh)
// registerWidgetTaskHandler(async () => {
//   await AppWidgetManager.updateAll();
// });

// Note: Keep this file un-imported by the app until the library is installed
// to avoid bundling errors. The widget code runs in its own Android context.

