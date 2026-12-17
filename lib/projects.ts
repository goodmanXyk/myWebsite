export interface Project {
  id: string;
  name: string;
  description: string;
  videos: { title: string; src: string }[];
}

export const projects: Project[] = [
  { id: "bin-picking", name: "无序抓取", description: "从随机摆放的工件中选取目标并完成抓取。", videos: [] },
  { id: "voice-picking", name: "语音抓取", description: "通过语音指令选择抓取目标。", videos: [] },
  { id: "yolox-picking", name: "YOLOX 抓取", description: "使用 YOLOX 检测目标并配合机器人执行抓取。", videos: [] },
];
