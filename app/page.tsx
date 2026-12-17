import { SiteNavbar } from "@/components/SiteNavbar";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <SiteNavbar />
      <main className="shell journal">
        <header className="masthead">
          <h1>Jason 的个人作品集</h1>
          <p>记录项目作品、动手实验和开发过程。</p>
        </header>

        <section className="feature" aria-labelledby="featured-title">
          <div className="feature-copy">
            <p className="feature-label">当前专题</p>
            <h2 id="featured-title">机器人抓取</h2>
            <p>工件摆放、语音指令和视觉检测，三种不同的抓取起点。</p>
            <a className="text-link" href="/robotics">查看专题 <span aria-hidden="true">↗</span></a>
          </div>
          <div className="engraving" aria-hidden="true" />
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <h2 id="work-title">近期作品</h2>
          <ul className="work-list">
            {projects.map((project) => (
              <li key={project.id}>
                <a className="work-row" href={`/robotics#${project.id}`}>
                  <span className="work-name">{project.name}</span>
                  <span className="work-description">{project.description}</span>
                  <span className="work-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <h2 id="about-title">关于我</h2>
          <div>
            <p>我是 Jason。我用这个网站整理自己的项目，记录它们想解决的问题、实现过程和实际效果。</p>
            <a className="text-link" href="https://github.com/goodmanXyk">在 GitHub 上找到我 <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>
    </>
  );
}
