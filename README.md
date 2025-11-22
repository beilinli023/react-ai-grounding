# 👁️ AI Visual Grounding Overlay (React)

**Give your AI Agent a pair of "eyes" to fix UI alignment perfectly.**

给你的 AI 编程助手装上一套“视觉坐标系”。

## 🤔 The Problem (痛点)

当我们把网页截图发给 AI（如 GPT-4V、Claude 3.5）并要求 *“把那个按钮往左移一点”* 时，AI 经常会改错。

原因很简单：**AI 看得懂代码，但没有像素级的空间感。** 它可以识别图像，但无法精确度量距离。

## 💡 The Solution (方案)

本项目在你的开发环境中注入一层 **Visual Grounding（视觉定位）** 蒙层，包含两个核心系统：

1. **G-Grid（全局网格）**：8px 栅格系统，让布局偏差一目了然。
2. **A-Anchor（组件锚点）**：自动为页面元素打上 ID 标签（A-01, A-02...）。

**现在，你的工作流变成了：**

1. 开启 `AIGroundingOverlay`。
2. 截图发给 AI。
3. 对 AI 说：*“Look at [A-05]. It's 4px off the grid line. Fix its margin.”*
4. **AI 完美执行，不再瞎猜。**

## 🚀 Quick Start

```bash
npm install react-ai-grounding
```

在你的根组件 (`App.jsx`) 中引入：

```jsx
import AIGroundingOverlay from 'react-ai-grounding';

function App() {
  const isDev = process.env.NODE_ENV === 'development';

  return (
    <>
      <YourApp />
      {/* 建议配合快捷键开关 */}
      {isDev && <AIGroundingOverlay enabled gridSize={8} />}
    </>
  );
}
```

## 🤖 System Prompt for AI

建议在你的 Agent（Cursor / Windsurf / ChatGPT）中配置以下 System Prompt，以获得最佳效果：

> **Role**: Front-end UI Expert with Visual Grounding capabilities.  
> **Context**: The user will provide a screenshot with a debug overlay.  
> 1. **Red Labels**（如 A-01）代表具体 DOM 元素。  
> 2. **Grid Lines** 之间的距离为 8px。  
> **Task**: When asked to fix layout, use the Grid to estimate pixel values and use Anchor IDs to locate the exact component in the code.

## ✨ Features

- **Zero Config**：自动扫描页面上的关键元素并打标。
- **Click-to-Copy**：点击红色的锚点标签，自动将该元素的 Computed Styles（宽 / 高 / Margin / Padding）复制到剪贴板，直接粘贴给 AI 分析。
- **Lightweight**：仅在开发环境运行，不影响生产包体积。

## 🛠️ 下一步怎么做？

1. **初始化仓库**：在本地建个文件夹，运行 `npm init`，并将 React 声明为 peerDependency。
2. **粘贴代码**：把 `src/AIGroundingOverlay.jsx` 和 `src/index.jsx` 发到你的项目里，或者通过打包工具转译 JSX。
3. **发布**：运行 `npm publish`。
4. **宣传**：发朋友圈或在社区分享这个 GitHub 仓库链接。

这一套下来，你就不仅仅是一个“有创意的前端”，而是一个 **“定义了 AI 辅助开发新标准”** 的开源作者。加油！

## License

MIT
