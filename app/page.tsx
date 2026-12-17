import { SiteNavbar } from "@/components/SiteNavbar";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <SiteNavbar />
      <main className="shell">
        <section className="hero">
          <h1>机器人抓取作品集</h1>
          <p>无序抓取、语音抓取和 YOLOX 抓取，展示机器人如何识别目标并完成抓取。</p>
          <div className="hero-actions">
            <a className="pill pill-primary" href="#projects">浏览作品</a>
          </div>
        </section>
        <section className="projects" id="projects" aria-label="抓取项目">
          {projects.map((project) => (
            <article className="project" key={project.id} id={project.id}>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              {project.videos.length ? project.videos.map((video) => (
                <figure key={video.src}>
                  <video controls playsInline preload="metadata" src={video.src} aria-label={video.title} />
                  <figcaption>{video.title}</figcaption>
                </figure>
              )) : <div className="video-pending">演示视频待上传</div>}
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
