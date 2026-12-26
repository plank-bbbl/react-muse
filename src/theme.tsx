import { createContext, useContext, type CSSProperties, type ReactNode } from "react";

/** react-muse 主题 token（CSS 变量）。覆盖任意一项即可定制风格。 */
export interface MuseThemeTokens {
  bg?: string;
  surface?: string;
  surface2?: string;
  text?: string;
  muted?: string;
  accent?: string;
  accent2?: string;
  accentSoft?: string;
  onAccent?: string;
  border?: string;
  radius?: string;
  font?: string;
}

export type MuseThemeMode = "light" | "dark";

interface MuseThemeContextValue {
  mode: MuseThemeMode;
  tokens: MuseThemeTokens;
}

const MuseThemeContext = createContext<MuseThemeContextValue>({ mode: "light", tokens: {} });

const TOKEN_TO_VAR: Record<keyof MuseThemeTokens, string> = {
  bg: "--rm-bg",
  surface: "--rm-surface",
  surface2: "--rm-surface-2",
  text: "--rm-text",
  muted: "--rm-muted",
  accent: "--rm-accent",
  accent2: "--rm-accent-2",
  accentSoft: "--rm-accent-soft",
  onAccent: "--rm-on-accent",
  border: "--rm-border",
  radius: "--rm-radius",
  font: "--rm-font",
};

export interface ThemeProviderProps {
  /** 浅色（奶油底）/ 深色（可可底），默认 light */
  mode?: MuseThemeMode;
  /** 覆盖主题 token，如 { accent: "#7c5cff", radius: "14px" } */
  tokens?: MuseThemeTokens;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

/**
 * 主题容器：给子树挂上 react-muse 的 CSS 变量。
 * 记得先引入样式：import "react-muse/style.css"
 */
export function ThemeProvider({ mode = "light", tokens = {}, className, style, children }: ThemeProviderProps) {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(tokens)) {
    if (value != null) vars[TOKEN_TO_VAR[key as keyof MuseThemeTokens]] = value;
  }
  return (
    <MuseThemeContext.Provider value={{ mode, tokens }}>
      <div
        className={`rm-theme${className ? ` ${className}` : ""}`}
        data-rm-theme={mode}
        style={{ ...vars, ...style } as CSSProperties}
      >
        {children}
      </div>
    </MuseThemeContext.Provider>
  );
}

/** 读取当前主题模式与 token。 */
export function useMuseTheme(): MuseThemeContextValue {
  return useContext(MuseThemeContext);
}
