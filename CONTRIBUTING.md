# 参与贡献

react-muse 是第三方 UI 库，模仿 Muse 的温暖圆润聊天风格，非官方，与 Meta 无关。

## 开发

```bash
bun install
bun run typecheck
bun run build
bun run build:demo
```

## 提交前检查

- `bun run typecheck` 通过（库 + 演示站）
- 新组件补进演示站 `examples/demo/main.tsx` 和 README 组件表
- 样式只用 `--rm-*` CSS 变量，不要写死颜色，保证深色主题可用

## 贡献者

- 鈴木（plank-bbbl）
- Muse（museonplank）
