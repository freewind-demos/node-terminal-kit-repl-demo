import termKit from "terminal-kit"

const terminal = termKit.terminal
const history: string[] = []
const spinnerFrames = ["|", "/", "-", "\\"]

function render(status = "状态: 空闲"): void {
  terminal.clear()
  terminal.bold.cyan("Terminal-Kit REPL Demo\n\n")
  terminal.dim("输入内容回车，1 秒后回复；Ctrl+C / Esc 退出\n\n")

  const visibleLines = history.slice(-10)
  if (visibleLines.length === 0) {
    terminal.dim("暂无消息\n")
  } else {
    for (const line of visibleLines) {
      terminal(`${line}\n`)
    }
  }

  terminal(`\n${status}\n\n`)
}

async function showSpinner(): Promise<void> {
  let spinnerIndex = 0

  await new Promise<void>((resolve) => {
    const spinnerTimer = setInterval(() => {
      render(`正在接收 ${spinnerFrames[spinnerIndex]}`)
      spinnerIndex = (spinnerIndex + 1) % spinnerFrames.length
    }, 100)

    render(`正在接收 ${spinnerFrames[spinnerIndex]}`)

    setTimeout(() => {
      clearInterval(spinnerTimer)
      resolve()
    }, 1000)
  })
}

async function main(): Promise<void> {
  const exit = (): never => {
    terminal.grabInput(false)
    terminal.styleReset()
    terminal.clear()
    terminal.green("Bye\n")
    process.exit(0)
  }

  process.on("SIGINT", exit)

  while (true) {
    render()
    terminal.green("> ")

    const value = await terminal.inputField({ cancelable: true }).promise
    const submittedValue = typeof value === "string" ? value : ""

    if (typeof value !== "string") {
      exit()
    }

    terminal("\n")

    const trimmed = submittedValue.trim()
    if (!trimmed) {
      continue
    }

    history.push(`你: ${trimmed}`)
    await showSpinner()
    history.push(`它: 收到：${trimmed}`)
  }
}

main().catch((error: unknown) => {
  terminal.grabInput(false)
  console.error(error)
  process.exit(1)
})
