# node-terminal-kit-hello-world-demo

## 简介

Terminal-Kit 是 Node.js 终端工具库，提供链式 API 调用来构建 TUI 界面。

## 快速开始

### 环境要求

- Node.js >= 14

### 运行

```bash
pnpm install
pnpm start
```

## 概念讲解

### 获取终端实例

```javascript
import termKit from "terminal-kit"
const terminal = termKit.terminal
```

### 链式调用样式

```javascript
terminal.bold.cyan("Hello").white(" World")
```

### 移动光标和绘制

```javascript
terminal.moveTo(x, y)  // 移动到指定位置
terminal.saveCursor()   // 保存光标位置
terminal.restoreCursor() // 恢复光标位置
```

### 颜色和样式

```javascript
terminal.bold     // 加粗
terminal.dim      // 暗淡
terminal.cyan     // 青色
terminal.bgWhite  // 白色背景
```

## 完整示例

```javascript
import termKit from "terminal-kit"

const terminal = termKit.terminal

terminal.clear()
terminal.bold.cyan("\n\n     🎮 Terminal-Kit Counter Demo\n\n")
terminal.dim("   Press ↑↓ to change | Press Esc to quit\n\n")

let count = 0

function drawCounter() {
  terminal.saveCursor()
  terminal.moveTo(25, 8)
  terminal.bold.white(`[ ${count >= 0 ? "+" : ""}${count} ]`)
  terminal.restoreCursor()
}

function drawBar() {
  terminal.saveCursor()
  terminal.moveTo(15, 10)
  terminal.dim("[")
  const barWidth = 40
  const filled = Math.max(0, Math.min(barWidth, barWidth / 2 + count))
  terminal.bgCyan(" ".repeat(Math.floor(filled)))
  terminal.bgWhite(" ".repeat(barWidth - Math.floor(filled)))
  terminal.dim("]")
  terminal.restoreCursor()
}

drawCounter()
drawBar()

terminal.on("key", (key) => {
  if (key === "UP") { count++; drawCounter(); drawBar() }
  else if (key === "DOWN") { count--; drawCounter(); drawBar() }
  else if (key === "ESCAPE") {
    terminal.clear()
    terminal.cyan("Goodbye!\n")
    process.exit(0)
  }
})
```

## 完整讲解

Terminal-Kit 的核心是**链式 API**，通过 `.` 连接样式和内容。

**光标管理**: `saveCursor/restoreCursor` 配合 `moveTo` 实现精确绘制，避免整屏重绘。

**事件监听**: `terminal.on("key", callback)` 监听按键事件。

**样式链**: `.bold.cyan` 可以无限链下去，最后跟实际内容。

相比组件化框架，Terminal-Kit 更接近底层，需要手动管理绘制逻辑。
