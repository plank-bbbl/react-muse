/**
 * react-muse —— 第三方 React UI 组件库，模仿 Muse 的温暖圆润聊天风格。
 * 非官方项目，与 Meta 无关。
 *
 * 用法：
 *   import "react-muse/style.css";
 *   import { ThemeProvider, ChatBubble, Composer } from "react-muse";
 */
export { ThemeProvider, useMuseTheme } from "./theme";
export type { MuseThemeMode, MuseThemeTokens, ThemeProviderProps } from "./theme";
export {
  Avatar,
  Button,
  Card,
  ChatBubble,
  Composer,
  OptionPills,
  ReactionBadge,
  TypingIndicator,
  VoiceWave,
} from "./components";
export type {
  AvatarProps,
  ButtonProps,
  CardProps,
  ChatBubbleProps,
  ComposerProps,
  OptionPillsProps,
  ReactionBadgeProps,
  TypingIndicatorProps,
  VoiceWaveProps,
} from "./components";
