import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { notoSansSC } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "OvixAI · 机器人抓取作品集",
  description: "无序抓取、语音抓取与 YOLOX 抓取项目演示。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN" className={`${GeistSans.variable} ${notoSansSC.variable}`}><body>{children}</body></html>;
}
