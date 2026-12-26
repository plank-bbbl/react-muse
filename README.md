<div align="center">

# 🧸 react-muse

**第三方 React UI 组件库，模仿 Muse 的温暖圆润聊天风格**

奶油底 · 珊瑚点缀 · 大圆角 · 柔和阴影 · 聊天气泡 · 虚线选项按钮

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-%3E%3D18-61dafb.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)](https://www.typescriptlang.org)
[![Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-ff7a59.svg)](https://plank-bbbl.github.io/react-muse/)

### 👉 [在线演示](https://plank-bbbl.github.io/react-muse/)

</div>

> ⚠️ **第三方项目，非官方，与 Meta 无关。** 本库只是模仿 Muse 的视觉风格，不包含任何官方代码、素材或商标资产。

## ✨ 功能

- 💬 **聊天全家桶**：聊天气泡、打字指示器、虚线选项按钮、语音条、表情反应角标
- 🧸 **温暖圆润**：奶油底 + 珊瑚/蜜桃渐变、大圆角、柔和阴影、呼吸/弹跳动画
- 🌗 **浅色 / 深色主题**：`ThemeProvider` 一键切换，CSS 变量 token 可任意覆盖
- 🪶 **零运行时依赖**：只 peer 依赖 `react`，样式是单个 CSS 文件
- 🔤 **TypeScript 优先**：完整类型定义

## 🚀 快速开始

```bash
npm install react-muse
# 或从 GitHub Release 下载 dist 打包
```

```tsx
import "react-muse/style.css";
import { ThemeProvider, ChatBubble, Avatar, Composer } from "react-muse";

export default function App() {
  return (
    <ThemeProvider>
      <ChatBubble from="other" avatar={<Avatar name="Muse" breathing />}>
        你好，我是 Muse 👋
      </ChatBubble>
      <ChatBubble from="me">哇，这个气泡好圆润</ChatBubble>
      <Composer onSend={(text) => console.log(text)} />
    </ThemeProvider>
  );
}
```

## 📦 组件

| 组件 | 说明 |
|---|---|
| `ThemeProvider` / `useMuseTheme` | 主题容器与 hook，`mode="light" \| "dark"`，`tokens` 覆盖配色/圆角/字体 |
| `ChatBubble` | 聊天气泡，`from="me" \| "other"`，可带头像和时间小字 |
| `Avatar` | 圆形头像，图片或首字占位，`breathing` 呼吸动画 |
| `TypingIndicator` | 三个跳动的圆点（正在输入） |
| `OptionPills` | 虚线边框选项按钮组，二选一那种 |
| `Card` | 圆润卡片，标题 + 描述 + 内容 |
| `Button` | `primary` / `soft` / `ghost` 三种按钮 |
| `Composer` | 聊天输入框，自适应高度、回车发送、Shift+回车换行 |
| `VoiceWave` | 语音条，波形 + 时长，播放时波形跳动 |
| `ReactionBadge` | 给气泡挂表情反应角标 ❤️ |

## 🎨 主题定制

```tsx
<ThemeProvider
  mode="dark"
  tokens={{ accent: "#7c5cff", radius: "14px", bg: "#17141f" }}
>
  {/* ... */}
</ThemeProvider>
```

可覆盖的 token：`bg`、`surface`、`surface2`、`text`、`muted`、`accent`、`accent2`、`accentSoft`、`onAccent`、`border`、`radius`、`font`。也可以直接在 CSS 里覆盖 `--rm-*` 变量。

## 🛠️ 本地开发

```bash
bun install
bun run typecheck   # 类型检查（库 + 演示站）
bun run build       # 构建 dist（JS + 类型 + style.css）
bun run build:demo  # 构建演示站到 examples/demo/dist
```

演示站源码在 `examples/demo/`，是一个模拟 Muse 聊天界面的完整示例。

## 🤝 参与贡献

见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📄 协议

[MIT](LICENSE) © 2026 鈴木

---

<div align="center">觉得可爱就给个 ⭐ 吧</div>
