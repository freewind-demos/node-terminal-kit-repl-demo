import termKit from "terminal-kit"

const terminal = termKit.terminal
const spinnerFrames = ["|", "/", "-", "\\"]

function writeCurrentLine(content: string): void {
  terminal("\r\x1b[2K")
  terminal(content)
}

async function showSpinner(): Promise<void> {
  let spinnerIndex = 0

  await new Promise<void>((resolve) => {
    const spinnerTimer = setInterval(() => {
      writeCurrentLine(`它: 正在输入 ${spinnerFrames[spinnerIndex]}`)
      spinnerIndex = (spinnerIndex + 1) % spinnerFrames.length
    }, 100)

    writeCurrentLine(`它: 正在输入 ${spinnerFrames[spinnerIndex]}`)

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
    writeCurrentLine("")
    terminal("\n")
    process.exit(0)
  }

  process.on("SIGINT", exit)
  terminal.bold.cyan("Terminal-Kit chat-style REPL demo\n")
  terminal.dim("输入内容回车，消息自然下滚；Ctrl+C / Esc 退出\n\n")

  while (true) {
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

    terminal(`你: ${trimmed}\n`)
    await showSpinner()
    writeCurrentLine(`它: 收到：${trimmed}`)
    terminal("\n")
  }
}

main().catch((error: unknown) => {
  terminal.grabInput(false)
  console.error(error)
  process.exit(1)
})
