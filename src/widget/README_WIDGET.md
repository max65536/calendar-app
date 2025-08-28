Android 桌面小组件（方案 B：react-native-android-widget）

目标：在桌面小组件显示当前的 干支年/月/日/时。

步骤一：预构建 + 安装依赖（需在项目根目录）

1) 生成原生工程
   npx expo prebuild -p android

2) 安装库（需要网络）
   yarn add react-native-android-widget
   # 为真机调试可选：yarn add -D expo-dev-client

3) （可选）构建 Dev Client
   npx expo run:android
   # 或使用 EAS Build/Android Studio 进行打包

步骤二：添加小组件代码

- 建议文件结构：
  - src/widget/GanzhiWidget.js          小组件布局与注册
  - src/widget/tasks.js                 刷新任务、点击处理

注意：本仓库未内置库的调用代码，以免在未安装依赖时打包报错。安装完依赖后，参考下方模板自己创建。

模板（示意，需根据库文档微调命名/导入）：

// src/widget/GanzhiWidget.js
// import { registerWidget } from 'react-native-android-widget';
// import { View, Text } from 'react-native-android-widget'; // 库自带的 RemoteViews 组件
// import dayjs from 'dayjs';
// import { getGanzhiAll } from '../utils/lunar';
//
// registerWidget('GanzhiWidget', () => {
//   const now = new Date();
//   const { gzYear, gzMonth, gzDay, gzHour } = getGanzhiAll(now);
//   const dateText = dayjs(now).format('YYYY年M月D日 HH:mm');
//   return (
//     <View style={{ padding: 12, backgroundColor: '#ffffff' }}>
//       <Text style={{ fontSize: 16, fontWeight: 'bold' }}>干支</Text>
//       <Text>年：{gzYear}</Text>
//       <Text>月：{gzMonth}</Text>
//       <Text>日：{gzDay}</Text>
//       <Text>时：{gzHour}</Text>
//       <Text style={{ marginTop: 4, color: '#64748b' }}>{dateText}</Text>
//     </View>
//   );
// });

// src/widget/tasks.js
// import { registerWidgetTaskHandler } from 'react-native-android-widget';
// import { AppWidgetManager } from 'react-native-android-widget';
//
// registerWidgetTaskHandler(async (widgetInfo) => {
//   // 执行刷新逻辑（通常只需重渲染即可），库会根据 registerWidget 返回的 UI 进行 RemoteViews 更新
//   await AppWidgetManager.updateAll();
// });

步骤三：AndroidManifest 与 Provider

库通常自带 config-plugin；若需要手工：

<receiver
  android:name=".WidgetProvider"
  android:exported="true"
  android:label="干支日历"
  android:icon="@mipmap/ic_launcher">
  <intent-filter>
    <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
  </intent-filter>
  <meta-data
    android:name="android.appwidget.provider"
    android:resource="@xml/ganzhi_widget_info" />
</receiver>

res/xml/ganzhi_widget_info.xml 里定义尺寸/更新时间（参考库文档）。

刷新策略建议：
- WorkManager 约 15 分钟刷新一次（系统限制），并监听 TIMEZONE_CHANGED/ TIME_CHANGED。
- 小组件点击触发一次即时刷新。

提示：
- 干支“时”已在 utils/lunar.js 提供计算方法（formatGanzhiHour / getGanzhiAll）。
- 若将来改用 Jetpack Glance（方案 A），同样可以在原生侧调用 JS 的规则或使用原生农历库。

