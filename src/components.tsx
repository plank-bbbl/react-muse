import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";

/* ================= Avatar ================= */

export interface AvatarProps {
  /** 头像图片地址；不传则显示 name 首字 */
  src?: string;
  /** 名字，用于首字占位和 alt */
  name?: string;
  /** 直径 px，默认 36 */
  size?: number;
  /** 呼吸动画（Muse 思考/说话时那种） */
  breathing?: boolean;
  className?: string;
}

export function Avatar({ src, name = "M", size = 36, breathing, className }: AvatarProps) {
  return (
    <span
      className={`rm-avatar${breathing ? " rm-avatar--breathing" : ""}${className ? ` ${className}` : ""}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.42) }}
      aria-label={name}
      role="img"
    >
      {src ? <img src={src} alt={name} /> : name.slice(0, 1).toUpperCase()}
    </span>
  );
}

/* ================= ChatBubble ================= */

export interface ChatBubbleProps {
  /** me = 自己发的（右侧珊瑚渐变），other = 对方（左侧白气泡） */
  from?: "me" | "other";
  /** 气泡旁头像（传 Avatar 或任意节点）；不传则不显示 */
  avatar?: ReactNode;
  /** 气泡下方小字，如时间「13:14」 */
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function ChatBubble({ from = "other", avatar, meta, children, className }: ChatBubbleProps) {
  return (
    <div className={`rm-bubble-row${from === "me" ? " rm-bubble-row--me" : ""}${className ? ` ${className}` : ""}`}>
      {avatar}
      <div>
        <div className={`rm-bubble rm-bubble--${from}`}>{children}</div>
        {meta != null && <div className="rm-bubble-meta">{meta}</div>}
      </div>
    </div>
  );
}

/* ================= TypingIndicator ================= */

export interface TypingIndicatorProps {
  /** 旁边的头像 */
  avatar?: ReactNode;
  className?: string;
}

/** 三个跳动的圆点 —— 对方正在输入。 */
export function TypingIndicator({ avatar, className }: TypingIndicatorProps) {
  return (
    <div className={`rm-bubble-row${className ? ` ${className}` : ""}`} aria-label="正在输入">
      {avatar}
      <div className="rm-typing">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

/* ================= OptionPills ================= */

export interface OptionPillsProps {
  options: string[];
  /** 当前选中的选项（受控） */
  value?: string;
  onSelect?: (option: string) => void;
  disabled?: boolean;
  className?: string;
}

/** 虚线边框选项按钮组 —— Muse 给你二选一时那种。 */
export function OptionPills({ options, value, onSelect, disabled, className }: OptionPillsProps) {
  return (
    <div className={`rm-options${className ? ` ${className}` : ""}`} role="group">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          disabled={disabled}
          className={`rm-option${value === option ? " rm-option--selected" : ""}`}
          onClick={() => onSelect?.(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

/* ================= Card ================= */

export interface CardProps {
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/** 圆润卡片：标题 + 描述 + 自定义内容。 */
export function Card({ title, description, children, className }: CardProps) {
  return (
    <div className={`rm-card${className ? ` ${className}` : ""}`}>
      {title != null && <h3 className="rm-card-title">{title}</h3>}
      {description != null && <p className="rm-card-desc">{description}</p>}
      {children}
    </div>
  );
}

/* ================= Button ================= */

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "soft" | "ghost";
}

export function Button({ variant = "primary", className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={`rm-btn rm-btn--${variant}${className ? ` ${className}` : ""}`} {...rest} />;
}

/* ================= Composer ================= */

export interface ComposerProps {
  placeholder?: string;
  /** 受控值；不传则内部维护 */
  value?: string;
  onChange?: (value: string) => void;
  /** 回车（非 Shift）或点发送按钮时触发，参数为 trim 后的文本 */
  onSend: (text: string) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  className?: string;
}

/** 聊天输入框：自适应高度、回车发送、Shift+回车换行。 */
export function Composer({
  placeholder = "说点什么…",
  value,
  onChange,
  onSend,
  disabled,
  autoFocus,
  className,
}: ComposerProps) {
  const [inner, setInner] = useState("");
  const text = value ?? inner;
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
    }
  }, [text]);

  const setText = (next: string) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send();
  };

  return (
    <form className={`rm-composer${className ? ` ${className}` : ""}`} onSubmit={onSubmit}>
      <textarea
        ref={ref}
        rows={1}
        value={text}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        aria-label="输入消息"
      />
      <button type="submit" className="rm-composer-send" disabled={disabled || !text.trim()} aria-label="发送">
        ↑
      </button>
    </form>
  );
}

/* ================= VoiceWave ================= */

export interface VoiceWaveProps {
  /** 时长（秒），显示为 0:07 */
  duration?: number;
  /** 播放中：波形跳动 */
  playing?: boolean;
  from?: "me" | "other";
  onToggle?: () => void;
  /** 波形柱子数，默认 18 */
  bars?: number;
  className?: string;
}

const BAR_HEIGHTS = [7, 12, 17, 10, 20, 14, 8, 16, 21, 12, 18, 9, 15, 20, 11, 17, 8, 13, 19, 10];

/** 语音条：波形 + 时长，点击切换播放状态。 */
export function VoiceWave({ duration = 0, playing, from = "other", onToggle, bars = 18, className }: VoiceWaveProps) {
  const mm = Math.floor(duration / 60);
  const ss = String(Math.floor(duration % 60)).padStart(2, "0");
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "暂停语音" : "播放语音"}
      className={`rm-voice${from === "me" ? " rm-voice--me" : ""}${playing ? " rm-voice--playing" : ""}${className ? ` ${className}` : ""}`}
    >
      <span aria-hidden>{playing ? "❚❚" : "▶"}</span>
      <span className="rm-voice-bars" aria-hidden>
        {Array.from({ length: bars }, (_, i) => (
          <i
            key={i}
            style={{
              height: BAR_HEIGHTS[i % BAR_HEIGHTS.length],
              animationDelay: `${(i % 6) * 0.12}s`,
            }}
          />
        ))}
      </span>
      <span className="rm-voice-time">{`${mm}:${ss}`}</span>
    </button>
  );
}

/* ================= ReactionBadge ================= */

export interface ReactionBadgeProps {
  /** 表情，如 ❤️ 😂 👍 */
  emoji: string;
  /** 数量，大于 1 时显示 */
  count?: number;
  children: ReactNode;
  className?: string;
}

/** 给任意内容（通常是气泡）右下角挂一个表情反应角标。 */
export function ReactionBadge({ emoji, count, children, className }: ReactionBadgeProps) {
  return (
    <span className={`rm-reaction${className ? ` ${className}` : ""}`}>
      {children}
      <span className="rm-reaction-badge">
        {emoji}
        {count != null && count > 1 && <small>{count}</small>}
      </span>
    </span>
  );
}
