# node-terminal-kit-repl-demo

基于 Terminal-Kit 的 chat-style REPL demo。

## 运行

```bash
pnpm install
pnpm run build
pnpm start
```

## 交互

- 消息自然下滚，不清屏
- 输入内容后回车
- 当前 assistant 行 1 秒 spinner
- 然后回复 `它: 收到：<输入>`
- `Ctrl+C` / `Esc` 退出
