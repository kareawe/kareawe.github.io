import './PortfolioPdf.css'

const projects = [
  {
    title: 'Agent 하네스와 격리 샌드박스',
    subtitle: '사내 AI 플랫폼 · 개발 서버 · 일본 고객사 PoC',
    role: '설계 · 구현 · 배포 · 운영',
    problem:
      'LLM이 짠 코드를 운영 서버에서 실행해 엑셀을 만들어야 했습니다. AI가 짠 코드가 맞는지 미리 알 수 없고 악의적인 프롬프트도 들어올 수 있어, 코드 실행만 샌드박스로 떼어 냈습니다. 코드가 인터넷·DB에 닿거나, 한 실행이 메모리를 다 써서 서버를 죽이면 안 됐고, 지시문에 적은 규칙은 모델이 자주 어겼습니다.',
    solution:
      'internal 망 · 비루트 · 읽기 전용 · cap_drop 샌드박스에서만 코드를 실행하고, 실행마다 /proc 노출 차단 · 메모리 상한 · OOM 우선순위 · 프로세스 그룹 정리를 넣었습니다. 지켜야 할 규칙은 출력 검증 · 결과 점검(최대 2회 수정) · 어드민 런타임 한도 · 기본 꺼짐 스위치로 코드에 옮겼습니다.',
    result:
      '사내 약 30명 · 500여 건 처리, 악성 코드 공격 시험 18종 차단 확인, 부하 측정(동시 30명 성공률 71% → 93%) 후 동시 실행 2→8 확대, 실제 LLM 평가 16개 중 15개 통과, 기록 줄이기로 입력 토큰 -52%(A/B 실측), 9분 헛돌던 재시도를 원인별 재시도 · 부분 결과 전달로 교체, 운영 장애 원인 3가지(경로 · NFS 그룹 · umask) 규명·수정.',
    stack: ['Python', 'MCP', 'Azure OpenAI', 'Docker', 'Linux'],
  },
  {
    title: 'SK AX 제안서 AI 플랫폼 — 보안 · 배포 · 운영',
    subtitle: '망분리 온프레미스 · MCP 서버 20여 개',
    role: '기능 개발 · 보안 점검 · 배포 · 운영',
    problem:
      '전사 배포 전에 KISA 기준 보안 검증이 필요했고, NAS를 마운트하는 백업 구조는 네트워크 장애가 곧 서버 장애가 되는 위험이 있었습니다.',
    solution:
      'iptables(DOCKER-USER) 허용 IP 규칙 · 인증키 권한 정리로 점검 항목을 개선하고, 서버별 rsnapshot + SSH push 백업과 ReaR OS 백업으로 바꿨습니다. 알림 없이 3주간 멈춘 백업(비밀번호 만료로 cron 미실행)과 OIDC 시계 차이 로그인 장애의 원인을 찾아 고쳤습니다.',
    result:
      'KISA 점검 108개 중 96개 개선 · 12개 소명 후 전사 배포, 실제 복구 테스트로 백업 검증, "성공 기록 확인" 방식으로 운영 점검 변경.',
    stack: ['MCP', 'FastAPI', 'Redis', 'Docker', 'iptables', 'rsnapshot', 'ReaR'],
  },
  {
    title: '반도체 공정 지연 위험 재조정 시스템',
    subtitle: 'SKALA · SK AX 기업 연계 프로젝트',
    role: 'Backend · 외부 AI 에이전트 연동',
    problem:
      '외부 재조정 에이전트 호출이 502로 실패해 연동 장애처럼 보였지만, 실제로는 재예측으로 바뀐 위험 ID와 그룹이 들고 있던 옛 ID가 어긋난 데이터 문제였습니다.',
    solution:
      'AI 호출 실패를 의미 단위로 나눠 404·409는 "처리할 수 없는 데이터 상태", 진짜 5xx만 연동 장애로 올리고, 같은 대기열 필터를 그룹 생성과 재동기화 양쪽에 적용했습니다.',
    result:
      '502 남발을 없애 장애와 데이터 상태를 구분할 수 있게 했고, 재조정안 생성까지 전 흐름을 검증했습니다.',
    stack: ['Spring Boot', 'PostgreSQL', 'External AI API'],
  },
]

function PortfolioPdf() {
  return (
    <div className="portfolio-page">
      <section className="a4-page">
        <header className="hero-section">
          <div>
            <p className="eyebrow">AI PLATFORM · AGENT PORTFOLIO</p>
            <h1>
              Agent가 안심하고 일할 환경을
              <br />
              만드는 김민재입니다.
            </h1>
            <p className="hero-desc">
              사내 AI 플랫폼에서 LLM이 짠 코드를 실행하는 Agent와 격리
              샌드박스를 만들고 운영합니다. 규칙은 프롬프트가 아니라 시스템으로
              지켜지게 만듭니다.
            </p>
          </div>

          <div className="hero-card">
            <p>Position</p>
            <strong>AI Platform Engineer (Agent)</strong>
            <span>
              Agent Runtime · Sandbox
              <br />
              Policy as Code
              <br />
              Cost · Eval · Ops
            </span>
          </div>
        </header>

        <section className="section">
          <div className="section-title">
            <span>01</span>
            <h2>About Me</h2>
          </div>

          <div className="highlight-box">
            <strong>"지시했다"와 "지켜진다"는 다릅니다.</strong>
            <p>
              엑셀 Agent를 만들며 지시문에 적은 규칙이 반복해서 무시되는 것을
              봤습니다. 그래서 꼭 지켜야 하는 것은 샌드박스 · 출력 검증 · 한도 같은
              시스템으로 옮겼고, 비용과 실패 지점은 trace와 토큰 합계로 보이게
              만들었습니다. 망분리된 온프레미스 환경에서 KISA 보안 점검과 장애
              대응을 하며 이 기준을 굳혔습니다. Claude Code를 주 개발 도구로 쓰며
              서브에이전트 · 워크트리 · 프로젝트 메모리 · MCP를 실제 업무에
              붙여 온 경험도 Agent 설계에 그대로 가져옵니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-title">
            <span>02</span>
            <h2>Core Strength</h2>
          </div>

          <div className="strength-grid">
            <div>
              <strong>Sandbox Isolation</strong>
              <p>망 · 권한 · 자원 · 실행 간 격리로 LLM 코드 실행</p>
            </div>
            <div>
              <strong>Policy as Code</strong>
              <p>출력 검증 · 결과 점검 · 런타임 한도 · 비밀 키 미노출</p>
            </div>
            <div>
              <strong>Cost · Reliability</strong>
              <p>입력 토큰 -52%, 원인별 재시도 · 부분 결과 전달</p>
            </div>
            <div>
              <strong>Ops · Incident</strong>
              <p>KISA 점검, 권한 · 시계 · 백업 장애 원인 규명</p>
            </div>
          </div>
        </section>
      </section>

      <section className="a4-page">
        <div className="section-title">
          <span>03</span>
          <h2>Projects</h2>
        </div>

        <div className="project-list">
          {projects.slice(0, 2).map((project, index) => (
            <article className="project-card large" key={project.title}>
              <div className="project-head">
                <div>
                  <p className="project-index">PROJECT {index + 1}</p>
                  <h3>{project.title}</h3>
                  <span>{project.subtitle}</span>
                </div>
                <em>{project.role}</em>
              </div>

              <div className="project-body">
                <p>
                  <b>문제</b>
                  {project.problem}
                </p>
                <p>
                  <b>해결</b>
                  {project.solution}
                </p>
                <p>
                  <b>결과</b>
                  {project.result}
                </p>
              </div>

              <div className="stack-list">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="a4-page">
        <div className="section-title">
          <span>04</span>
          <h2>Additional Project</h2>
        </div>

        <article className="project-card large">
          <div className="project-head">
            <div>
              <p className="project-index">PROJECT 3</p>
              <h3>{projects[2].title}</h3>
              <span>{projects[2].subtitle}</span>
            </div>
            <em>{projects[2].role}</em>
          </div>

          <div className="project-body">
            <p>
              <b>문제</b>
              {projects[2].problem}
            </p>
            <p>
              <b>해결</b>
              {projects[2].solution}
            </p>
            <p>
              <b>결과</b>
              {projects[2].result}
            </p>
          </div>

          <div className="stack-list">
            {projects[2].stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </article>

        <section className="section">
          <div className="section-title">
            <span>05</span>
            <h2>Tech Stack</h2>
          </div>

          <div className="tech-grid">
            <div>
              <strong>Agent Platform</strong>
              <p>LLM Agent · Tool Calling, MCP, Code Sandbox, Scenario Eval, Claude Code</p>
            </div>
            <div>
              <strong>Backend · Data</strong>
              <p>Python · FastAPI, Spring Boot, PostgreSQL, Redis</p>
            </div>
            <div>
              <strong>Infra · Operation</strong>
              <p>Linux, Docker, iptables, rsnapshot · ReaR, ELK</p>
            </div>
            <div>
              <strong>Data · AI</strong>
              <p>Azure OpenAI, RAG, OCR, XGBoost · SHAP</p>
            </div>
          </div>
        </section>

        <section className="closing-section">
          <h2>제가 만들고 싶은 가치</h2>
          <p>
            Agent에게 일을 맡기려면 먼저 안심하고 맡길 수 있는 환경이 있어야
            합니다. 금융 수준의 보안 기준을 지키면서도 Agent가 실제로 쓸모 있게
            일하도록, 격리 · 정책 · 관측 · 평가를 갖춘 실행 환경을 만드는 데
            집중하겠습니다.
          </p>
        </section>
      </section>
    </div>
  )
}

export default PortfolioPdf
