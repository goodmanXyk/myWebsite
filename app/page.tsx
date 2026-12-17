import { SiteNavbar } from "@/components/SiteNavbar";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <SiteNavbar />
      <main className="shell">
        <section className="hero" aria-labelledby="intro">
          <div>
            <h1 id="intro">Jason 的<br />个人作品集</h1>
            <p>这里记录我做过的项目、动手实验，以及值得留下的开发过程。</p>
            <a className="pill pill-primary" href="#work">浏览作品 <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-feature">
            <p className="eyebrow">当前专题</p>
            <h2>机器人抓取</h2>
            <p>从目标检测、语音交互到实体抓取，看看机器人如何接收信息并完成操作。</p>
            <a href="/robotics">查看专题 <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">近期作品</h2>
            <a href="/robotics">机器人抓取专题 <span aria-hidden="true">↗</span></a>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <a className="project project-link" key={project.id} href={`/robotics#${project.id}`}>
                <span className="project-heading"><span>{project.name}</span><span aria-hidden="true">↗</span></span>
                <p>{project.description}</p>
              </a>
            ))}
          </div>
        </section>
        <section className="about" id="about" aria-labelledby="about-title">
          <h2 id="about-title">关于我</h2>
          <div>
            <p>我是 Jason。我用这个网站整理自己的项目，记录它们想解决的问题、实现过程和实际效果。</p>
            <a href="https://github.com/goodmanXyk">在 GitHub 上找到我 <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
    </>
  );
}
