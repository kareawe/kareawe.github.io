import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import { projects } from '../data/projects'

const skillGroups = [
  {
    label: 'Agent Platform',
    tags: ['LLM Agent · Tool Calling', 'MCP 서버', 'Code Sandbox (Docker 격리)', 'Agent 시나리오 평가', 'Claude Code', 'Azure OpenAI'],
  },
  {
    label: 'AI · ML',
    tags: ['LLM / RAG', 'Gemini API', 'XGBoost · SHAP', 'OCR', 'TensorFlow · PyTorch', 'Scikit-learn'],
  },
  {
    label: 'Data',
    tags: ['Python', 'SQL', 'Pandas · NumPy', 'Weaviate', 'Data Modeling', 'Financial Modeling'],
  },
  {
    label: 'Frontend',
    tags: ['React / Next.js', 'TypeScript', 'React Query', 'Zustand', 'Optimistic Update'],
  },
  {
    label: 'Backend · Infra',
    tags: ['Python · FastAPI', 'Spring Boot', 'Redis', 'PostgreSQL', 'Docker', 'Linux · iptables'],
  },
]

const timeline = [
  {
    period: '2020.03 — 2026.08',
    title: '가천대학교',
    sub: '금융수학과 / AI·소프트웨어학부 (소프트웨어전공)',
    active: false,
  },
  {
    period: '2025.03 — 2025.08',
    title: '가천카카오SW아카데미 6기',
    sub: 'Full-Stack & AI 집중 과정',
    active: false,
  },
  {
    period: '2026.01.06 — 2026.06',
    title: 'SKALA AI 과정 3기',
    sub: 'AI 심화 과정 수료',
    active: false,
  },
  {
    period: '2026.07.15 — 재직 중',
    title: '애커튼테크놀로지서비스',
    sub: 'AI 혁신 TF팀 · SKAX 제안 AI 개발 및 운영',
    active: true,
  },
]

const certs = [
  { name: 'SQLD', sub: 'SQL Developer', done: true },
  { name: 'ADsP', sub: 'Advanced Data Semi-Professional', done: true },
  { name: '정보처리기사', sub: 'Engineer Information Processing', done: false },
  { name: 'SQLP', sub: 'SQL Professional', done: false },
]

export default function Home() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      {/* HERO */}
      <section
        className="band"
        style={{
          minHeight: '90vh',
          display: 'flex',
          alignItems: 'center',
          paddingTop: '5rem',
        }}
      >
        <div className="band-grid" aria-hidden />
        <div className="container">
          <div className="band-chip rise" style={{ marginBottom: '1.8rem' }}>
            <span
              className="pulse-dot"
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#34d399',
                display: 'inline-block',
                boxShadow: '0 0 8px rgba(52,211,153,0.7)',
              }}
            />
            새로운 기회를 찾고 있습니다
          </div>

          <h1
            className="rise"
            style={{
              ['--d' as string]: '90ms',
              fontSize: 'clamp(2.2rem, 7vw, 4.6rem)',
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              marginBottom: '1.4rem',
            }}
          >
            <span className="shine">Agent</span>가 안심하고
            <br />
            일할 환경을 만듭니다
          </h1>

          <p className="muted rise" style={{ fontSize: '1.05rem', maxWidth: 580, marginBottom: '2.2rem', ['--d' as string]: '180ms' }}>
            사내 AI 플랫폼에서{' '}
            <strong style={{ color: '#fff', fontWeight: 600 }}>LLM이 짠 코드를 실행하는 Agent와
            격리 샌드박스</strong>를 만들고 운영합니다. Agent가 지켜야 할 한도와 규칙을 프롬프트가
            아니라 코드로 강제하고, 비용과 실패 지점을 보이게 만드는 일을 합니다.
          </p>

          <div className="rise" style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', ['--d' as string]: '270ms' }}>
            <Link to="/projects" className="btn btn-primary">
              프로젝트 보기 →
            </Link>
            <a
              href="https://github.com/kareawe"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              GitHub ↗
            </a>
            <Link to="/portfolio-export" className="btn btn-ghost">
              포트폴리오 PDF
            </Link>
          </div>

          <div className="stats rise" style={{ ['--d' as string]: '380ms' }}>
            <div>
              <b>현직</b>
              <span>사내 Agent 운영 배포</span>
            </div>
            <div>
              <b>{projects.length}개</b>
              <span>핵심 프로젝트</span>
            </div>
            <div>
              <b>{certs.filter((c) => c.done).length}개</b>
              <span>자격증 (SQLD · ADsP)</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section container" style={{ paddingBottom: '1rem' }}>
        <div className="section-head reveal">
          <span className="idx">01</span>
          <h2>Featured Work</h2>
          <span className="rule" />
          <Link to="/projects" className="link-arrow" style={{ whiteSpace: 'nowrap' }}>
            전체 보기 <span>→</span>
          </Link>
        </div>

        <div className="work-list">
          {projects.map((p, i) => (
            <Link
              key={p.id}
              to={`/projects#${p.id}`}
              className={`work-row reveal${p.featured ? ' is-featured' : ''}`}
              style={{ ['--d' as string]: `${i * 70}ms` }}
            >
              <span className="glance-num">{String(i + 1).padStart(2, '0')}</span>
              <span style={{ minWidth: 0 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                  <span style={{ fontWeight: 650, letterSpacing: '-0.02em' }}>{p.title}</span>
                  <span className={`badge${p.featured ? ' badge-live' : ''}`}>{p.badge}</span>
                </span>
                <span className="muted" style={{ display: 'block', fontSize: '0.8rem' }}>
                  {p.period} · {p.highlights.slice(0, 2).join(' · ')}
                </span>
              </span>
              <span className="arrow" aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section container">
        <div className="section-head reveal">
          <span className="idx">02</span>
          <h2>About</h2>
          <span className="rule" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.4rem',
          }}
        >
          <div className="card reveal">
            <p className="muted" style={{ lineHeight: 1.9 }}>
              <strong style={{ color: 'var(--text)' }}>"지시했다"와 "지켜진다"는 다릅니다.</strong>{' '}
              Agent에 지시문으로 적은 규칙이 무시되는 것을 여러 번 보고, 꼭 지켜야 하는 것은 샌드박스·출력 검증·한도 같은
              시스템으로 옮겼습니다. 망분리된 온프레미스 환경에서 보안 점검과 장애 대응을 하며 이 기준을 굳혔습니다.
            </p>
            <div style={{ height: 1, background: 'var(--border)', margin: '1.4rem 0' }} />
            <p className="muted" style={{ lineHeight: 1.9 }}>
              새 도구는 직접 써 보고 판단합니다. Claude Code를 주 개발 도구로 쓰며
              <strong style={{ color: 'var(--text)' }}> 서브에이전트 · 워크트리 · 프로젝트 메모리 · MCP</strong>를
              실제 업무에 붙여 왔고, 그 경험을 사내 Agent 설계에 그대로 가져옵니다.
            </p>
          </div>

          <div className="card reveal" style={{ ['--d' as string]: '90ms' }}>
            <p className="eyebrow" style={{ marginBottom: '1.4rem' }}>Education / Career</p>
            {timeline.map((item, i, arr) => (
              <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      marginTop: 6,
                      background: item.active ? 'var(--accent)' : 'var(--border-strong)',
                      flexShrink: 0,
                    }}
                  />
                  {i < arr.length - 1 && (
                    <span style={{ width: 1, flex: 1, background: 'var(--border)', minHeight: 30 }} />
                  )}
                </div>
                <div style={{ paddingBottom: i < arr.length - 1 ? '1.3rem' : 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-faint)' }}>
                      {item.period}
                    </span>
                    {item.active && <span className="tag tag-accent">In Progress</span>}
                  </div>
                  <p style={{ fontWeight: 600, margin: '0.2rem 0' }}>{item.title}</p>
                  <p className="muted" style={{ fontSize: '0.85rem' }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section container">
        <div className="section-head reveal">
          <span className="idx">03</span>
          <h2>Tech Stack</h2>
          <span className="rule" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.2rem',
          }}
        >
          {skillGroups.map((group, i) => (
            <div key={group.label} className="card card-hover reveal" style={{ ['--d' as string]: `${i * 70}ms` }}>
              <p style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>
                {group.label}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {group.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section container" style={{ paddingBottom: '7rem' }}>
        <div className="section-head reveal">
          <span className="idx">04</span>
          <h2>Certifications</h2>
          <span className="rule" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
            gap: '1rem',
          }}
        >
          {certs.map((cert, i) => (
            <div key={cert.name} className="card card-hover reveal" style={{ textAlign: 'center', ['--d' as string]: `${i * 70}ms` }}>
              <p style={{ fontWeight: 700, fontSize: '1.4rem', letterSpacing: '-0.02em' }}>
                {cert.name}
              </p>
              <p className="muted" style={{ fontSize: '0.78rem', margin: '0.4rem 0 1rem' }}>
                {cert.sub}
              </p>
              <span className={`tag ${cert.done ? 'tag-accent' : ''}`}>
                {cert.done ? '취득' : 'In Progress'}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
