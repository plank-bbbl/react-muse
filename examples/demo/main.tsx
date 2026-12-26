import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Avatar,
  Button,
  Card,
  ChatBubble,
  Composer,
  OptionPills,
  ReactionBadge,
  ThemeProvider,
  TypingIndicator,
  VoiceWave,
  type MuseThemeMode,
} from "../../src/index";

interface Msg {
  id: number;
  from: "me" | "other";
  text: string;
}

const REPLIES = [
  "收到！这就是 react-muse 的气泡，圆角大大的，颜色暖暖的。",
  "你试试下面的虚线选项按钮，那是 Muse 给你二选一时的样子。",
  "语音条也能点，波形会跳。深色模式在右上角切换。",
  "整个演示站只用了 react-muse 的组件，零运行时依赖哦。",
];

let nextId = 100;

function App() {
  const [mode, setMode] = useState<MuseThemeMode>("light");
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 1, from: "other", text: "你好，我是 Muse 👋 这是 react-muse 的演示站，模仿我的聊天风格。" },
    { id: 2, from: "me", text: "哇，这个气泡好圆润" },
    { id: 3, from: "other", text: "奶油底、珊瑚点缀、大圆角、柔和阴影——就是这个味儿。下面选一个试试：" },
  ]);
  const [typing, setTyping] = useState(false);
  const [picked, setPicked] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const replyIdx = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const reply = () => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { id: nextId++, from: "other", text: REPLIES[replyIdx.current++ % REPLIES.length] }]);
    }, 1100);
  };

  const send = (text: string) => {
    setMsgs((m) => [...m, { id: nextId++, from: "me", text }]);
    reply();
  };

  const pick = (option: string) => {
    setPicked(option);
    send(option);
  };

  return (
    <ThemeProvider mode={mode} style={{ minHeight: "100dvh" }}>
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "20px 16px 28px", display: "flex", flexDirection: "column", minHeight: "100dvh" }}>
        <header style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <Avatar name="Muse" size={44} breathing />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 19 }}>react-muse</div>
            <div style={{ fontSize: 12.5, opacity: 0.65 }}>第三方 React UI 库 · 模仿 Muse 风格 · 非官方</div>
          </div>
          <Button variant="soft" onClick={() => setMode(mode === "light" ? "dark" : "light")}>
            {mode === "light" ? "🌙 深色" : "☀️ 浅色"}
          </Button>
        </header>

        <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: "10px 2px 18px" }}>
          {msgs.map((m, i) =>
            m.from === "other" ? (
              <ChatBubble key={m.id} from="other" avatar={<Avatar name="Muse" size={32} />} meta={i === 0 ? "Muse" : undefined}>
                {m.text}
              </ChatBubble>
            ) : (
              <ChatBubble key={m.id} from="me">
                {i === 1 ? <ReactionBadge emoji="❤️">{m.text}</ReactionBadge> : m.text}
              </ChatBubble>
            ),
          )}

          <div style={{ marginLeft: 42 }}>
            <OptionPills options={["好，给我看看组件", "先聊聊别的"]} value={picked} onSelect={pick} />
          </div>

          <ChatBubble from="other" avatar={<Avatar name="Muse" size={32} />}>
            <VoiceWave duration={7} playing={playing} onToggle={() => setPlaying(!playing)} />
          </ChatBubble>

          <Card
            title="📦 组件清单"
            description="ChatBubble · Avatar · TypingIndicator · OptionPills · Card · Button · Composer · VoiceWave · ReactionBadge · ThemeProvider（浅/深主题）"
          >
            <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
              <Button onClick={() => send("来个主要按钮")}>主要按钮</Button>
              <Button variant="soft" onClick={() => send("软按钮也不错")}>软按钮</Button>
              <Button variant="ghost" onClick={() => send("幽灵按钮")}>幽灵按钮</Button>
            </div>
          </Card>

          {typing && <TypingIndicator avatar={<Avatar name="Muse" size={32} breathing />} />}
        </div>

        <Composer placeholder="和 Muse 说点什么…（回车发送）" onSend={send} autoFocus />
        <p style={{ textAlign: "center", fontSize: 12, opacity: 0.55, margin: "14px 0 0" }}>
          react-muse · MIT · 第三方项目，与 Meta 无关 ·{" "}
          <a href="https://github.com/plank-bbbl/react-muse" style={{ color: "inherit" }}>GitHub</a>
        </p>
      </div>
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
