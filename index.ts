import termKit from "terminal-kit"

const terminal = termKit.terminal
let count = 0

function clearAndDrawFrame(): void {
  terminal.clear()
  terminal.bold.cyan("\n\n     Terminal-Kit Counter Demo\n\n")
  terminal.dim("   Press Up/Down to change | Press Esc or q to quit\n\n")
}

function drawCounter(): void {
  terminal.saveCursor()
  terminal.moveTo(25, 8)
  terminal.bold.white(`[ ${count >= 0 ? "+" : ""}${count} ]`)
  terminal.restoreCursor()
}

function drawBar(): void {
  terminal.saveCursor()
  terminal.moveTo(15, 10)
  terminal.dim("[")
  const barWidth = 40
  const filled = Math.max(0, Math.min(barWidth, Math.round(barWidth / 2 + count)))
  terminal.bgCyan(" ".repeat(filled))
  terminal.bgWhite(" ".repeat(barWidth - filled))
  terminal.dim("]")
  terminal.restoreCursor()
}

function render(): void {
  clearAndDrawFrame()
  drawCounter()
  drawBar()
}

function exit(): never {
  terminal.grabInput(false)
  terminal.clear()
  terminal.green("Goodbye!\n")
  process.exit(0)
}

terminal.grabInput(true)

terminal.on("key", (key: string) => {
  if (key === "UP") {
    count += 1
    render()
    return
  }

  if (key === "DOWN") {
    count -= 1
    render()
    return
  }

  if (key === "ESCAPE" || key.toLowerCase() === "q" || key === "CTRL_C") {
    exit()
  }
})

render()
