import termKit from "terminal-kit"

const terminal = termKit.terminal

// 清除屏幕
terminal.clear()

// 标题
terminal.bold.cyan("\n\n     🎮 Terminal-Kit Counter Demo\n\n")
terminal.dim("   Press ↑↓ to change | Press Esc to quit\n\n")

// 计数器
let count = 0

function drawCounter() {
  // 回到行开头并清除到行尾，然后画新的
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

// 初始绘制
drawCounter()
drawBar()

// 按键事件
terminal.on("key", (key) => {
  if (key === "UP") {
    count++
    drawCounter()
    drawBar()
  } else if (key === "DOWN") {
    count--
    drawCounter()
    drawBar()
  } else if (key === "ESCAPE") {
    terminal.clear()
    terminal cyan("Goodbye!\n")
    process.exit(0)
  }
})
