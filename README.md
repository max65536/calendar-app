# Calendar App (阳历 / 农历 / 干支)

一个使用 React Native（Expo）构建的简洁日历，包含：

- 阳历（公历）
- 农历（含中文日期、月份、节日、节气）
- 干支纪年/纪月/纪日（天干地支）

## 安装

需要 Node.js 18+。首次在项目目录执行：

```bash
npm install
```

如果安装阶段网络受限，请稍后重试。确保安装以下依赖：

```bash
npm i expo react react-native expo-status-bar dayjs solarlunar
```

## 运行

```bash
npm start
```

按提示在 Expo Go（iOS/Android）中扫码预览，或运行：

```bash
npm run android
npm run ios
```

## Android 桌面小组件（方案 B）

本项目支持采用“Plan B：react-native-android-widget”路线，在同一仓库内为 Android 桌面添加一个显示干支年/月/日/时的小组件。

- 不能在 Expo Go 预览；需要 `expo prebuild` 后安装到设备。
- 代码与步骤文档见 `WIDGET_DEV.md` 与 `src/widget/README_WIDGET.md`。
- 小组件布局与刷新逻辑示例见 `src/widget/*.template.js`（安装依赖后去掉 `.template` 后缀）。

## 代码结构

- `App.js`：应用入口
- `src/screens/CalendarScreen.js`：日历页面（顶部导航、月视图、详情面板）
- `src/ui/CalendarHeader.js`：月份切换与“今天”按钮
- `src/ui/MonthGrid.js`：6 行 x 7 列的月视图栅格（包含农历小字）
- `src/utils/lunar.js`：农历与干支的转换与格式化（使用 `solarlunar`）
- `src/widget/`：Android 桌面小组件模板与开发说明（方案 B）

说明：若 `solarlunar` 未安装，页面仍可加载，但农历/干支/节气/节日会显示占位提示。

## 自定义

- 修改 `MonthGrid.js` 可调整每个日期单元格的样式和显示信息（已高亮周末、支持显示节气/节日）。
- 现在支持：
  - 左右滑动切换月份（在月视图区域）。
  - 长按某一天添加事件；有事件的日期会显示绿色小圆点，详情面板可查看并删除事件。
- 需要节气、节日等进阶功能，可在 `lunar.js` 中扩展 `solarlunar` 的返回值，或引入额外算法/数据。
