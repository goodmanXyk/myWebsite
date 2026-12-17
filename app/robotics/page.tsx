import type { Metadata } from "next";
import { SiteNavbar } from "@/components/SiteNavbar";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "机器人抓取 · Jason 的个人作品集",
  description: "无序抓取、语音抓取与 YOLOX 抓取项目演示。",
};

export default function RoboticsPage() {
  return (
    <>
      <SiteNavbar />
      <main className="shell topic">
        <a className="back-link" href="/#work">← 返回作品集</a>
        <h1>机器人抓取</h1>
        <div className="projects">
          {projects.map((project) => (
            <article className="project" key={project.id} id={project.id}>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              {project.videos.length ? project.videos.map((video) => (
                <figure key={video.src}>
                  <video controls playsInline preload="none" src={video.src} aria-label={video.title} />
                  <figcaption>{video.title}</figcaption>
                </figure>
              )) : <p className="video-pending">演示视频待上传</p>}
            </article>
          ))}
        </div>
      </main>
    </>
  );
}
