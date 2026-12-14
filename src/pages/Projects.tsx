import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { projects, type Project, type Trouble } from '../data/projects'

export default function Projects() {
  const revealRef = useReveal()

  return (
    <div ref={revealRef}>
      {/* Navy header band */}
      <section className="band" style={{ paddingTop: '8.5rem', paddingBottom: '3.2rem' }}>
        <div className="container">
          <p className="eyebrow rise" style={{ marginBottom: '0.9rem' }}>Selected Work</p>
          <h1 className="rise" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', fontWeight: 700, letterSpacing: '-0.04em', ['--d' as string]: '80ms' }}>
            핵심 프로젝트
          </h1>
          <p className="muted rise" style={{ marginTop: '0.8rem', maxWidth: 600, ['--d' as string]: '160ms' }}>
            현업에서 운영 중인 서비스부터 팀 프로젝트까지{' '}
            <strong style={{ color: '#fff' }}>{projects.length}개</strong>를 정리했습니다. 카드를 누르면 해당
            프로젝트로 이동하고, 각 항목은 펼쳐서 자세히 볼 수 있습니다.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: '2.4rem', paddingBottom: '7rem' }}>
        {/* At a glance */}
        <nav className="glance no-print" aria-label="프로젝트 목록">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(p.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className={`glance-card reveal${p.featured ? ' is-featured' : ''}`}
              style={{ ['--d' as string]: `${i * 70}ms` }}
            >
              <div className="glance-top">
                <span className="glance-num">{String(i + 1).padStart(2, '0')}</span>
                <span className={`badge${p.featured ? ' badge-live' : ''}`}>{p.badge}</span>
              </div>
              <p className="glance-title">{p.title}</p>
              <p className="glance-meta">{p.period} · {p.role}</p>
              <p className="glance-hl">{p.highlights[0]}</p>
            </a>
          ))}
        </nav>

        <div className="project-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem', marginTop: '2.6rem' }}>
          {projects.map((p, i) => (
            <div key={p.id} id={p.id} className="reveal project-item" style={{ scrollMarginTop: 84 }}>
              <ProjectCard project={p} index={i + 1} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [troubleKo, troubleEn] = project.troubleLabel ?? ['트러블슈팅', 'Troubleshooting']

  return (
    <article className={`card project-card${project.featured ? ' is-featured' : ''}`} style={{ padding: '2rem' }}>
      {/* Head */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.55rem', flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-faint)' }}>
              PROJECT {String(index).padStart(2, '0')}
            </span>
            <span className={`badge${project.featured ? ' badge-live' : ''}`}>{project.badge}</span>
          </div>
          <h2 style={{ fontSize: '1.45rem', fontWeight: 650, letterSpacing: '-0.02em', lineHeight: 1.35 }}>{project.title}</h2>
          <p className="muted" style={{ fontSize: '0.85rem', marginTop: '0.3rem' }}>{project.subtitle}</p>
        </div>
        <span className="tag tag-accent role-tag" style={{ whiteSpace: 'nowrap', flexShrink: 0 }}>{project.role}</span>
      </div>

      <p style={{ lineHeight: 1.8, marginBottom: '1.1rem' }}>{project.summary}</p>

      {/* Highlights */}
      <ul className="hl-list">
        {project.highlights.map((h) => (
          <li key={h}>
            <span className="hl-check" aria-hidden>✓</span>
            {h}
          </li>
        ))}
      </ul>

      {/* Meta */}
      <div className="ov-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem', margin: '1.4rem 0 0.4rem' }}>
        <Meta label="개발 기간" value={project.period} />
        <Meta label="기여도" value={`${project.contribution}%`} sub={project.contributionRole} accent bar={Number(project.contribution)} />
        <Meta label="기술 스택" value={project.stack.join(' · ')} />
      </div>

      {project.ai && (
        <div className="ai-note">
          <span className="ai-note-k">AI 핵심</span>
          <span style={{ fontSize: '0.82rem', color: 'var(--text)' }}>{project.ai}</span>
        </div>
      )}

      {/* Key UI or architecture */}
      {project.diagram ? (
        <Block label="시스템 구조" en="Architecture">
          {project.diagram === 'excel-agent' ? <ExcelAgentDiagram /> : <ProposalDiagram />}
          <p style={{ fontSize: '0.72rem', color: 'var(--text-faint)', marginTop: '0.6rem', textAlign: 'center' }}>
            🔒 사내 보안 정책으로 실제 화면 대신 구조도로 대체합니다
          </p>
        </Block>
      ) : project.image ? (
        <Block label="핵심 화면" en="Key UI">
          <figure style={{ margin: 0 }}>
            <div className="shot">
              <img src={project.image} alt={project.imageCaption ?? project.title} loading="lazy" style={{ width: '100%', maxHeight: 320, objectFit: 'contain' }} />
            </div>
            <figcaption style={{ fontSize: '0.72rem', color: 'var(--text-faint)', marginTop: '0.4rem', textAlign: 'center' }}>
              {project.imageCaption ?? '핵심 화면'}
            </figcaption>
          </figure>
        </Block>
      ) : null}

      {/* Troubleshooting / Work */}
      <Block label={troubleKo} en={troubleEn} accent>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
          {project.troubles.map((t, i) => (
            <TroubleItem key={t.title} num={i + 1} trouble={t} defaultOpen={project.featured && i === 0} />
          ))}
        </div>
      </Block>

      {project.link && (
        <div style={{ marginTop: '1.2rem', paddingTop: '1.1rem', borderTop: '1px solid var(--border)', textAlign: 'right' }}>
          <a href={project.link} target="_blank" rel="noreferrer" className="link-arrow">
            GitHub <span>↗</span>
          </a>
        </div>
      )}
      <style>{`@media (max-width:560px){ .ov-grid{ grid-template-columns: 1fr !important; } .role-tag{ display:none !important; } }`}</style>
    </article>
  )
}

function ProposalDiagram() {
  const box = (x: number, y: number, w: number, h: number, title: string, sub?: string, cls = '') => (
    <g className={`tp-node ${cls}`}>
      <rect x={x} y={y} width={w} height={h} rx={9} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 4} className="tp-t">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 13} className="tp-s">{sub}</text>}
    </g>
  )
  const label = (x: number, y: number, text: string) => (
    <text x={x} y={y} className="tp-l">{text}</text>
  )
  return (
    <div className="tp">
      <svg viewBox="0 0 900 600" role="img" aria-label="제안서 AI 플랫폼 서버 구성과 데이터 흐름">
        <defs>
          <marker id="tp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="tp-head" />
          </marker>
          <marker id="tp-arrow-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="tp-head-b" />
          </marker>
        </defs>

        {/* 바깥: 사용자 · 외부 서비스 · 빌드 — 각 선이 수평으로 들어가게 높이를 맞춤 */}
        {box(20, 56, 160, 50, '사내 사용자', '웹 · 관리자 · PPT 애드인')}
        {box(20, 114, 160, 36, 'IdP (외부)', undefined, 'tp-ext')}
        {box(20, 154, 160, 36, 'Azure OpenAI (외부)', undefined, 'tp-ext')}
        {box(20, 222, 160, 62, '빌드 서버', 'CI 빌드 → 사내 레지스트리', 'tp-ops')}

        {/* 데이터센터 */}
        <rect x={205} y={16} width={680} height={570} rx={14} className="tp-zone" />
        <text x={225} y={36} className="tp-zone-t">판교 데이터센터 · 망분리 온프레미스</text>

        {/* App 서버 */}
        <rect x={225} y={48} width={300} height={232} rx={11} className="tp-server" />
        <text x={240} y={68} className="tp-h">App 서버 · 운영</text>
        {box(240, 78, 270, 30, 'nginx · iptables 허용 IP만', undefined, 'tp-sec')}
        {box(240, 116, 270, 30, 'web · admin · backend')}
        {box(240, 154, 270, 30, 'MCP 게이트웨이 4종')}
        {box(240, 192, 130, 42, 'excel-sandbox', 'internal 망', 'tp-sec')}
        {box(380, 192, 130, 42, 'Filebeat', '로그 수집')}
        <text x={375} y={262} className="tp-s">Docker Compose · 레지스트리 이미지로 배포</text>

        {/* DB · ELK · Staging */}
        <rect x={610} y={48} width={255} height={76} rx={11} className="tp-server" />
        <text x={625} y={68} className="tp-h">DB 서버</text>
        <text x={737} y={100} className="tp-t">PostgreSQL · pgvector · Redis</text>

        <rect x={610} y={142} width={255} height={76} rx={11} className="tp-server" />
        <text x={625} y={162} className="tp-h">ELK 서버</text>
        <text x={737} y={194} className="tp-t">Elasticsearch · Kibana</text>

        <rect x={610} y={236} width={255} height={64} rx={11} className="tp-server tp-dim" />
        <text x={625} y={256} className="tp-h">Staging 서버</text>
        <text x={737} y={284} className="tp-s">올인원 검증 · 백업 대상 아님</text>

        {/* NAS */}
        <rect x={225} y={420} width={640} height={152} rx={11} className="tp-server" />
        <text x={240} y={440} className="tp-h">NAS (NFS)</text>
        {box(240, 452, 200, 104, '서비스 파일', '업로드 · 생성 파일')}
        <g className="tp-node tp-backup">
          <rect x={455} y={452} width={395} height={104} rx={9} />
          <text x={652} y={474} className="tp-t">백업 저장소</text>
          <text x={652} y={498} className="tp-s">서버별 rsnapshot 세대 → SSH push-only</text>
          <text x={652} y={518} className="tp-s">ReaR OS 백업 · 실제 복구 테스트</text>
          <text x={652} y={538} className="tp-s">ES 스냅샷 4시간 · 월 1회 아카이브 (SLM)</text>
        </g>

        {/* 서비스 흐름 */}
        <g className="tp-edge">
          <line x1={180} y1={88} x2={238} y2={93} markerEnd="url(#tp-arrow)" />
          <line x1={240} y1={131} x2={182} y2={131} markerEnd="url(#tp-arrow)" />
          <line x1={240} y1={169} x2={182} y2={172} markerEnd="url(#tp-arrow)" />
          <line x1={180} y1={253} x2={223} y2={253} markerEnd="url(#tp-arrow)" />
          <line x1={510} y1={131} x2={608} y2={90} markerEnd="url(#tp-arrow)" />
          <line x1={510} y1={213} x2={608} y2={182} markerEnd="url(#tp-arrow)" />
          <line x1={300} y1={280} x2={300} y2={450} markerEnd="url(#tp-arrow)" />
        </g>
        {/* 백업 흐름 */}
        <g className="tp-edge tp-edge-backup">
          <line x1={490} y1={280} x2={490} y2={450} markerEnd="url(#tp-arrow-b)" />
          <polyline points="865,86 880,86 880,400 800,400 800,450" markerEnd="url(#tp-arrow-b)" />
          <polyline points="865,180 880,180" />
        </g>
        {label(209, 80, 'HTTPS')}
        {label(560, 98, 'SQL · 캐시')}
        {label(560, 186, '로그')}
        {label(300, 360, '파일 읽기 · 쓰기')}
        {label(490, 360, 'rsnapshot · ReaR')}
        {label(836, 392, 'DB · ES 스냅샷')}
      </svg>
      <div className="tp-legend">
        <span><i className="tp-k tp-k-flow" />서비스 흐름</span>
        <span><i className="tp-k tp-k-backup" />백업 흐름</span>
        <span><i className="tp-k tp-k-sec" />보안 경계</span>
        <span>빌드 서버의 이미지는 운영 · Staging 서버가 함께 받아 씀</span>
      </div>
    </div>
  )
}

function ExcelAgentDiagram() {
  const setup = [
    { t: '파일 수집 · 변환', d: 'PDF · 스캔 OCR · Office · 이미지 · zip' },
    { t: '큰 작업 판정', d: 'RFP · 20쪽 이상이면 5분 → 20분' },
    { t: '양식 질문 판단', d: '새 결과물이면 양식부터 묻기' },
    { t: '지난 턴 기록 압축', d: '도구 결과 · 코드 앞뒤만 (-52%)' },
  ]
  const guards = ['시간', '토큰', '도구 호출 수', '고치기 횟수']
  const tools = [
    { g: '읽기', items: ['list_files', 'read_document', 'query_table', 'view_image'] },
    { g: '추출 · 점검', items: ['extract_fields', 'audit_excel'] },
    { g: '실행', items: ['run_python'] },
  ]
  const fixes = ['서식 표 바로잡기', '차트 축 복구', '수식 재계산', '열 너비 보정']
  const warns = ['수식 손실', '합계 값 박힘', '분석 값 박힘', '계산 불일치', '순환 참조', '양식 손상', '슬라이서 손실', '언어(한글 섞임)']
  const stops = ['answered', 'timeout', 'token_budget', 'tool_budget', 'check_budget', 'llm_error']

  return (
    <div className="hx">
      <div className="hx-legend">
        <span><i className="hx-dot hx-dot-code" />코드로 강제 (결정적)</span>
        <span><i className="hx-dot hx-dot-llm" />LLM 판단 (확률적)</span>
      </div>

      <div className="hx-entry">
        <span className="hx-pill">웹 채팅 · ko/ja/en</span>
        <span className="hx-arrow">→</span>
        <span className="hx-pill">Backend 대화 엔진</span>
        <span className="hx-arrow">→</span>
        <span className="hx-pill hx-code">MCP excel_run_task</span>
        <span className="hx-note">어드민 런타임 한도 · 기능 스위치(기본 꺼짐)</span>
      </div>
      <div className="hx-down" aria-hidden><span /></div>

      <section className="hx-stage">
        <header><b>1</b> 턴 준비 <em>Turn setup</em></header>
        <div className="hx-grid4">
          {setup.map((s) => (
            <div key={s.t} className="hx-box hx-code">
              <strong>{s.t}</strong>
              <span>{s.d}</span>
            </div>
          ))}
        </div>
      </section>
      <div className="hx-down" aria-hidden><span /></div>

      <section className="hx-stage hx-loop">
        <header><b>2</b> Agent 루프 <em>Agent loop · 도구를 안 부를 때까지 반복</em></header>
        <div className="hx-loop-row">
          <div className="hx-box hx-code">
            <strong>가드 (매 반복)</strong>
            <div className="hx-tags">
              {guards.map((g) => <span key={g}>{g}</span>)}
            </div>
            <span>2분 남으면 마무리 안내 · 넘으면 도구를 막고 답변 강제</span>
          </div>
          <span className="hx-arrow">→</span>
          <div className="hx-box hx-llm">
            <strong>LLM 호출</strong>
            <span>gpt-6-sol · Responses API</span>
            <span>대기 120~600초 · 429/5xx만 재시도</span>
          </div>
          <span className="hx-arrow">→</span>
          <div className="hx-box">
            <strong>도구 7종</strong>
            {tools.map((t) => (
              <div key={t.g} className="hx-toolrow">
                <em>{t.g}</em>
                <code>{t.items.join(' · ')}</code>
              </div>
            ))}
          </div>
        </div>
        <div className="hx-back">↺ 점검 경고가 붙으면 다시 루프로 — 고치기는 최대 2번, 넘으면 남은 경고를 알리고 종료</div>
      </section>
      <div className="hx-down" aria-hidden><span /></div>

      <section className="hx-stage">
        <header><b>3</b> run_python → 격리 샌드박스 → 결과 점검 <em>Sandbox + post-check</em></header>
        <div className="hx-lib">
          <strong>run_python 안의 도우미 라이브러리 — 함수 70개</strong>
          <span>모델에는 도구 7종만 주고, 기능은 코드에서 조합</span>
          <code>xlfill · xlclean · xlchart · xlcompare · xlmask 외</code>
        </div>
        <div className="hx-sandbox">
          <div className="hx-box hx-code">
            <strong>excel-sandbox 컨테이너</strong>
            <span>internal 망(인터넷 · DB 차단) · 토큰 인증</span>
            <span>비루트 · 읽기 전용 루트 · cap_drop ALL</span>
            <span>실행별 메모리 상한 · OOM 우선 · /proc 차단</span>
            <span>동시 실행 슬롯 · 자리 없으면 503</span>
          </div>
          <span className="hx-arrow">→</span>
          <div className="hx-box hx-code">
            <strong>자동 보정</strong>
            <ol className="hx-steps">
              {fixes.map((f) => <li key={f}>{f}</li>)}
            </ol>
          </div>
          <span className="hx-arrow">→</span>
          <div className="hx-box hx-code">
            <strong>경고 8종 → 모델에게 반환</strong>
            <div className="hx-tags">
              {warns.map((w) => <span key={w}>{w}</span>)}
            </div>
          </div>
        </div>
      </section>
      <div className="hx-down" aria-hidden><span /></div>

      <section className="hx-stage">
        <header><b>4</b> 턴 마무리 <em>Turn end</em></header>
        <div className="hx-grid4">
          <div className="hx-box hx-code">
            <strong>일본어 출력 검증</strong>
            <span>결과 파일 · 답변의 한글을 일괄 치환, 고치기 전 초안 삭제</span>
          </div>
          <div className="hx-box hx-code">
            <strong>바뀐 시트 비교</strong>
            <span>턴 전후 시트 지문으로 새로 만든 · 고친 시트만 표시</span>
          </div>
          <div className="hx-box hx-code">
            <strong>종료 사유</strong>
            <div className="hx-tags hx-mono">
              {stops.map((s) => <span key={s}>{s}</span>)}
            </div>
          </div>
          <div className="hx-box hx-code">
            <strong>관측</strong>
            <span>JSONL trace · 답변별 토큰 합계 · 파일 카드 1장</span>
          </div>
        </div>
      </section>
    </div>
  )
}

function Block({ label, en, accent, children }: { label: string; en: string; accent?: boolean; children: React.ReactNode }) {
  return (
    <div className="pblock" style={{ padding: '1.3rem 0 0.2rem', marginTop: '1.1rem', borderTop: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '0.98rem', fontWeight: 650, color: accent ? 'var(--accent)' : 'var(--text)' }}>{label}</h3>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.08em', color: 'var(--text-faint)', textTransform: 'uppercase' }}>{en}</span>
      </div>
      {children}
    </div>
  )
}

function Meta({ label, value, sub, accent, bar }: { label: string; value: string; sub?: string; accent?: boolean; bar?: number }) {
  return (
    <div style={{ background: 'var(--bg-soft)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.8rem 0.9rem' }}>
      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', letterSpacing: '0.06em', color: 'var(--text-faint)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
        {label}
      </p>
      <p style={{ fontSize: '0.84rem', fontWeight: 600, color: accent ? 'var(--accent)' : 'var(--text)', lineHeight: 1.45 }}>{value}</p>
      {bar !== undefined && (
        <div className="meter" aria-hidden>
          <span style={{ ['--w' as string]: `${bar}%` }} />
        </div>
      )}
      {sub && <p className="muted" style={{ fontSize: '0.72rem', marginTop: '0.35rem' }}>{sub}</p>}
    </div>
  )
}

function TroubleItem({ num, trouble, defaultOpen }: { num: number; trouble: Trouble; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen)
  const rows: { k: string; v: string }[] = [
    { k: '문제', v: trouble.problem },
    ...(trouble.cause ? [{ k: '원인', v: trouble.cause }] : []),
    ...(trouble.solution ? [{ k: '해결', v: trouble.solution }] : []),
  ]

  return (
    <div className={`trouble${open ? ' is-open' : ''}`}>
      <button className="trouble-head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span className="trouble-num">{num}</span>
        <span className="trouble-titles">
          <span className="trouble-title">{trouble.title}</span>
          <span className="trouble-result">
            <span className="trouble-result-k">성과</span>
            {trouble.result}
          </span>
        </span>
        <span className="trouble-chev" aria-hidden>⌄</span>
      </button>

      <div className="collapse">
        <div className="collapse-inner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '0.9rem' }}>
            {rows.map((r) => (
              <div key={r.k} style={{ display: 'grid', gridTemplateColumns: '46px 1fr', gap: '0.7rem' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)', paddingTop: '0.05rem' }}>{r.k}</span>
                <span className="muted" style={{ fontSize: '0.85rem', lineHeight: 1.65 }}>{r.v}</span>
              </div>
            ))}
            {trouble.actions && (
              <div style={{ display: 'grid', gridTemplateColumns: '46px 1fr', gap: '0.7rem' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--text-muted)', paddingTop: '0.05rem' }}>한 일</span>
                <ul className="action-list">
                  {trouble.actions.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            )}
            {trouble.lesson && (
              <div style={{ display: 'grid', gridTemplateColumns: '46px 1fr', gap: '0.7rem' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--accent)', paddingTop: '0.05rem' }}>배운 점</span>
                <span style={{ fontSize: '0.85rem', lineHeight: 1.65, fontWeight: 600 }}>{trouble.lesson}</span>
              </div>
            )}
          </div>

          {trouble.code && <pre className="code-block">{trouble.code}</pre>}

          {trouble.todo && (
            <p className="todo-note" style={{ fontSize: '0.66rem', color: 'var(--text-faint)', marginTop: '0.6rem', textAlign: 'right' }}>
              * 성과 수치 실측값 확인 필요
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
