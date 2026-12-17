import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jason 的个人作品集 · OvixAI",
  description: "Jason 的个人网站，记录项目作品、技术实验与开发过程。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
