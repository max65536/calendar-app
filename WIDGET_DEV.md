# Android 桌面小组件（方案 B：react-native-android-widget）

目标：同一 RN 项目内，增加“干支年/月/日/时”桌面小组件。底层使用 Android RemoteViews（通过库的 JS/TS DSL 映射）。

限制与前置：
- 不能在 Expo Go 内开发/预览；需预构建（prebuild）并安装到真机或模拟器。
- 后台定时刷新受限，建议 15 分钟左右（系统限流）；可额外监听 TIME_CHANGED 或点击触发刷新。

## 1. 预构建和依赖

```bash
# 生成原生工程（仅一次）
npx expo prebuild -p android

# 安装库
yarn add react-native-android-widget

# 可选：更顺滑的真机调试，使用 Dev Client
yarn add -D expo-dev-client
npx expo run:android  # 或用 Android Studio 运行
```

确保 `app.json` 已设置包名（本项目为 `com.anonymous.calendarapp`）。

## 2. 新建小组件代码

在 `src/widget/` 下已提供模板：
- `src/widget/GanzhiWidget.template.js`
- `src/widget/tasks.template.js`

安装依赖后，将文件重命名为：
- `GanzhiWidget.js`
- `tasks.js`

并根据库 README 调整导入/组件名（不同版本 API 可能略有差异）。核心逻辑：

```js
import dayjs from 'dayjs';
import { getGanzhiAll } from '../src/utils/lunar';

// registerWidget('GanzhiWidget', () => {
//   const now = new Date();
//   const { gzYear, gzMonth, gzDay, gzHour } = getGanzhiAll(now);
//   return (
//     <Column>
//       <TextView>年：{gzYear}</TextView>
//       <TextView>月：{gzMonth}</TextView>
//       <TextView>日：{gzDay}</TextView>
//       <TextView>时：{gzHour}</TextView>
//       <TextView>{dayjs(now).format('YYYY年M月D日 HH:mm')}</TextView>
//     </Column>
//   );
// });

// registerWidgetTaskHandler(async () => {
//   await AppWidgetManager.updateAll();
// });
```

`getGanzhiAll(date)` 会从 `solarlunar` 拿年/月/日的干支，并用日干推导“时柱”。

## 3. AndroidManifest 与 Provider

有些版本的库带 config plugin，可自动注入 provider；若没有，请在 `android/app/src/main/AndroidManifest.xml` 中添加：

```xml
<receiver
    android:name=".widget.WidgetProvider"
    android:exported="true"
    android:label="干支小组件"
    android:icon="@mipmap/ic_launcher">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data
        android:name="android.appwidget.provider"
        android:resource="@xml/ganzhi_widget_info" />
</receiver>
```

在 `android/app/src/main/res/xml/ganzhi_widget_info.xml`（新建目录 `xml`）添加：

```xml
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="180dp"
    android:minHeight="110dp"
    android:updatePeriodMillis="0"  <!-- 依赖任务/点击触发刷新 -->
    android:widgetCategory="home_screen"
    android:resizeMode="horizontal|vertical">
</appwidget-provider>
```

若库提供 CLI 或自动生成 XML/Manifest，请以库文档为准。

## 4. 刷新策略

- 周期刷新：用 WorkManager 触发 task handler（库一般封装好了，或可配置闹钟/任务）；频率建议 >= 15 分钟。
- 即时刷新：监听 `TIME_CHANGED` / `TIMEZONE_CHANGED` / 小组件点击。
- 注意功耗：不建议每分钟强刷。

## 5. 运行与调试

```bash
# 安装到设备
npx expo run:android   # 或 Android Studio 运行 assembleDebug

# 添加桌面小组件
# 长按桌面空白 → 小组件 → 选择“干支小组件” → 放置
```

日志：使用 `adb logcat` 或 Android Studio Logcat 观察更新/异常日志。

## 6. 常见问题

- Metro/打包找不到 `react-native-android-widget`：说明未安装依赖或模板文件被直接引用。请先安装库，并确认模板文件未在应用代码中 import。
- 刷新不生效：确认 Manifest 的 provider 注册、`ganzhi_widget_info.xml` 存在、并且 task handler 正常执行。
- 时柱准确性：`src/utils/lunar.js` 的时柱推导基于常用公式（日干推时干 + 子时 23-01），如需真太阳时或更精细规则，可自行扩展。

