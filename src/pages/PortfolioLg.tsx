import "./PortfolioLg.css";

/* LG AI연구원 EXAONE Lab · AI Sandbox Infrastructure Engineer for LLM 지원용 PDF 포트폴리오.
 * 기존 /portfolio(PortfolioPdf) 는 그대로 두고 따로 만든 사본. 인쇄(PDF로 저장)용 A4 5쪽. */

const TOTAL = 5;

function Foot({ n }: { n: number }) {
  return (
    <div className="lg-foot">
      <span>김민재 · AI Sandbox Infrastructure Engineer for LLM 지원</span>
      <span>
        {n} / {TOTAL}
      </span>
    </div>
  );
}

/* 구조도: 사용자 → 백엔드 → MCP(엑셀 Agent) → 샌드박스 컨테이너(실행별 Landlock) */
function SandboxDiagram() {
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    t: string,
    s?: string,
    dark?: boolean,
  ) => (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        fill={dark ? "#111827" : "#ffffff"}
        stroke={dark ? "#111827" : "#9ca3af"}
        strokeWidth={1.2}
      />
      <text
        x={x + w / 2}
        y={y + (s ? h / 2 - 3 : h / 2 + 4)}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={700}
        fill={dark ? "#f9fafb" : "#111827"}
      >
        {t}
      </text>
      {s && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fontSize={9.5}
          fill={dark ? "#d1d5db" : "#6b7280"}
        >
          {s}
        </text>
      )}
    </g>
  );
  return (
    <svg
      viewBox="0 0 640 262"
      role="img"
      aria-label="엑셀 Agent 샌드박스 구조도"
    >
      <defs>
        <marker
          id="lg-arr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="#4b5563" />
        </marker>
      </defs>

      {box(8, 104, 88, 46, "사용자", "채팅에서 요청")}
      {box(116, 104, 100, 46, "채팅 백엔드", "세션 · 파일 업로드")}
      {box(
        236,
        88,
        142,
        78,
        "MCP 서버 · 엑셀 Agent",
        "LLM이 코드 생성 · 결과 점검",
        true,
      )}
      {box(236, 14, 142, 44, "LLM API", "모델 키는 MCP 쪽에만")}
      {box(236, 204, 142, 44, "인터넷 · DB · Redis", "샌드박스와 연결 없음")}

      <line
        x1={96}
        y1={127}
        x2={114}
        y2={127}
        stroke="#4b5563"
        strokeWidth={1.3}
        markerEnd="url(#lg-arr)"
      />
      <line
        x1={216}
        y1={127}
        x2={234}
        y2={127}
        stroke="#4b5563"
        strokeWidth={1.3}
        markerEnd="url(#lg-arr)"
      />
      <line
        x1={307}
        y1={88}
        x2={307}
        y2={60}
        stroke="#4b5563"
        strokeWidth={1.3}
        markerEnd="url(#lg-arr)"
      />

      {/* 샌드박스 컨테이너 */}
      <rect
        x={402}
        y={10}
        width={232}
        height={244}
        rx={12}
        fill="#fff7fa"
        stroke="#a50034"
        strokeWidth={1.4}
        strokeDasharray="5 4"
      />
      <text
        x={518}
        y={29}
        textAnchor="middle"
        fontSize={11}
        fontWeight={800}
        fill="#a50034"
      >
        샌드박스 컨테이너 · internal 망
      </text>
      <polyline
        points="378,140 394,140 394,60 412,60"
        fill="none"
        stroke="#4b5563"
        strokeWidth={1.3}
        markerEnd="url(#lg-arr)"
      />
      <text
        x={388}
        y={100}
        fontSize={9}
        fill="#4b5563"
        textAnchor="middle"
        transform="rotate(-90 388 100)"
      >
        토큰 인증
      </text>

      {box(
        414,
        40,
        208,
        40,
        "실행 서버",
        "동시 실행 슬롯 · 시간 제한 · 대기 상한",
      )}

      <rect
        x={414}
        y={92}
        width={100}
        height={78}
        rx={9}
        fill="#ffffff"
        stroke="#111827"
        strokeWidth={1.3}
      />
      <text
        x={464}
        y={110}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#111827"
      >
        실행 A
      </text>
      <text
        x={464}
        y={126}
        textAnchor="middle"
        fontSize={9.3}
        fill="#a50034"
        fontWeight={700}
      >
        Landlock
      </text>
      <text x={464} y={141} textAnchor="middle" fontSize={9.3} fill="#4b5563">
        세션 A 폴더
      </text>
      <text x={464} y={155} textAnchor="middle" fontSize={9.3} fill="#4b5563">
        + 실행 전용 임시 폴더
      </text>

      <rect
        x={522}
        y={92}
        width={100}
        height={78}
        rx={9}
        fill="#ffffff"
        stroke="#111827"
        strokeWidth={1.3}
      />
      <text
        x={572}
        y={110}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#111827"
      >
        실행 B
      </text>
      <text
        x={572}
        y={126}
        textAnchor="middle"
        fontSize={9.3}
        fill="#a50034"
        fontWeight={700}
      >
        Landlock
      </text>
      <text x={572} y={141} textAnchor="middle" fontSize={9.3} fill="#4b5563">
        세션 B 폴더
      </text>
      <text x={572} y={155} textAnchor="middle" fontSize={9.3} fill="#4b5563">
        + 실행 전용 임시 폴더
      </text>

      <line
        x1={464}
        y1={80}
        x2={464}
        y2={90}
        stroke="#4b5563"
        strokeWidth={1.2}
        markerEnd="url(#lg-arr)"
      />
      <line
        x1={572}
        y1={80}
        x2={572}
        y2={90}
        stroke="#4b5563"
        strokeWidth={1.2}
        markerEnd="url(#lg-arr)"
      />
      <text
        x={518}
        y={135}
        textAnchor="middle"
        fontSize={14}
        fontWeight={800}
        fill="#b91c1c"
      >
        ✕
      </text>

      <text x={518} y={188} textAnchor="middle" fontSize={9.5} fill="#374151">
        비루트 · 읽기 전용 루트 · capability 전부 제거
      </text>
      <text x={518} y={202} textAnchor="middle" fontSize={9.5} fill="#374151">
        메모리 · CPU · 프로세스 수 한도 · 실행별 메모리 상한
      </text>
      {box(414, 212, 208, 32, "세션 폴더만 마운트", undefined)}

      <line
        x1={402}
        y1={226}
        x2={380}
        y2={226}
        stroke="#b91c1c"
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <text
        x={391}
        y={222}
        textAnchor="middle"
        fontSize={11}
        fontWeight={800}
        fill="#b91c1c"
      >
        ✕
      </text>
    </svg>
  );
}

export default function PortfolioLg() {
  return (
    <div className="lg-pf">
      {/* ───────────── 1쪽: 소개 ───────────── */}
      <section className="lg-page">
        <header className="lg-hero">
          <div>
            <p className="lg-eyebrow">LG AI RESEARCH · EXAONE LAB</p>
            <h1>
              LLM이 만든 코드를
              <br />
              <em>안전하게 실행하는 환경</em>을
              <br />
              만들고 직접 깨 보는 김민재입니다.
            </h1>
            <p className="lg-hero-desc">
              SK AX에서 제안서 AI를 개발하며, LLM이 짠 파이썬 코드를 실행해
              엑셀을 만드는 Agent의 샌드박스를 설계하고 운영했습니다. 샌드박스에
              악성 코드를 직접 넣어 시험하고, 찾은 문제를 실행 단위 격리로
              막았습니다.
            </p>
          </div>
          <div className="lg-hero-card">
            <div>
              <small>지원 직무</small>
              <strong>
                AI Sandbox Infrastructure
                <br />
                Engineer for LLM
              </strong>
            </div>
            <p>
              Container 격리 · 실행 단위 격리
              <br />
              Kubernetes(EKS) 배포 · 운영
              <br />
              로그 · 메트릭 수집과 대시보드
            </p>
            <div className="lg-contact">
              kimminjae1573@naver.com
              <br />
              github.com/kareawe
            </div>
          </div>
        </header>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>ABOUT</span>
            <h2>"격리했다"와 "격리된다"는 다릅니다</h2>
          </div>
          <div className="lg-box accent">
            <p>
              샌드박스를 비루트 · 읽기 전용 · 내부망 컨테이너로 만들고 나서,
              운영과 같은 제한으로 띄운 샌드박스에 악성 코드 21종을 직접 넣어
              봤습니다. 컨테이너 바깥은 잘 막혔지만, 모든 실행이 같은 계정으로
              돌기 때문에 실행끼리는 나뉘지 않는다는 것을 시험에서 확인했습니다.
              그래서 실행마다 Landlock 규칙을 걸어 자기 세션 폴더 안에 가두고,
              같은 시험을 다시 돌려 막힌 것과 아직 막지 못한 것을 나눠
              적었습니다. 설정이 아니라 시험 결과로 격리를 말하는 것이 제 작업
              방식입니다.
            </p>
          </div>
        </section>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>FIT</span>
            <h2>공고와 맞닿은 경험</h2>
          </div>
          <table className="lg-map">
            <thead>
              <tr>
                <th>공고 항목</th>
                <th>구분</th>
                <th>제 경험</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Container 기반 실행 환경 개발 · 운영</td>
                <td className="lg-tag">자격</td>
                <td>
                  LLM 코드 실행용 샌드박스 컨테이너 설계 · 운영 — 내부망 ·
                  비루트 · 읽기 전용 · 자원 한도, 실행 서버 API
                </td>
              </tr>
              <tr>
                <td>Kubernetes 운영 · 개발</td>
                <td className="lg-tag">자격</td>
                <td>
                  이미 구성된 EKS 클러스터에 AI 에이전트 서버 배포 파이프라인
                  구성 · 운영 (프로브 · 리소스 · Secret)
                </td>
              </tr>
              <tr>
                <td>실행 안정성 · 모니터링 · 로깅 · 메트릭</td>
                <td className="lg-tag">업무</td>
                <td>
                  실행 시간 제한 · 동시 실행 슬롯 · 하위 프로세스 정리, 서버 5대
                  Filebeat · Metricbeat 연동과 Kibana 대시보드
                </td>
              </tr>
              <tr>
                <td>가상화 격리 기술 이해 (gVisor · microVM 등)</td>
                <td className="lg-tag">우대</td>
                <td>
                  컨테이너 격리의 한계를 시험으로 확인하고, 커널을 공유하지 않는
                  방식을 다음 검토 방향으로 정리
                </td>
              </tr>
              <tr>
                <td>AI Agent 이해</td>
                <td className="lg-tag">우대</td>
                <td>
                  엑셀 Agent의 실행 루프(코드 생성 → 샌드박스 실행 → 결과 점검 →
                  수정)와 샌드박스를 함께 설계
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>CONTENTS</span>
            <h2>목차</h2>
          </div>
          <div className="lg-grid2">
            <div className="lg-box soft">
              <h3>
                01 엑셀 Agent 샌드박스 <small>2 – 3쪽</small>
              </h3>
              <p>
                컨테이너 격리 → 21종 시험 → 문제 3가지 → 실행별 Landlock →
                한계와 다음 과제
              </p>
            </div>
            <div className="lg-box soft">
              <h3>
                02 EKS 배포 · 운영 <small>4쪽</small>
              </h3>
              <p>
                GitHub Actions → 레지스트리 → EKS 배포, 프로브 · 리소스 설정
              </p>
            </div>
            <div className="lg-box soft">
              <h3>
                03 Filebeat · Metricbeat 연동과 대시보드 <small>4쪽</small>
              </h3>
              <p>서버 5대 로그 · 메트릭 수집 연동, Kibana 대시보드 8개</p>
            </div>
            <div className="lg-box soft">
              <h3>
                04 생산 스케줄링 Agent · 05 백업 · KISA <small>5쪽</small>
              </h3>
              <p>외부 Agent 연동 정합성 설계, 보안 점검 · 백업 복구 검증</p>
            </div>
          </div>
        </section>

        <Foot n={1} />
      </section>

      {/* ───────────── 2쪽: 샌드박스 ① ───────────── */}
      <section className="lg-page">
        <div className="lg-proj-head">
          <div>
            <p className="idx">PROJECT 01 · 가장 중요한 작업</p>
            <h2>엑셀 Agent 샌드박스 — LLM이 만든 코드를 안전하게 실행하기</h2>
            <p className="sub">
              사내 AI 플랫폼 · 엑셀 Agent · 2026.09 – 진행 중
            </p>
          </div>
          <span className="role">설계 · 구현 · 시험 · 운영</span>
        </div>

        <div className="lg-flow">
          <div>
            <b>문제</b>LLM 코드를 서버에서 실행
          </div>
          <div>
            <b>설계</b>컨테이너 격리
          </div>
          <div>
            <b>시험</b>악성 코드 21종
          </div>
          <div className="on">
            <b>발견</b>실행끼리 안 나뉨
          </div>
          <div className="on">
            <b>보완</b>실행별 Landlock
          </div>
          <div>
            <b>남은 일</b>실행 단위 자원 격리
          </div>
        </div>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>PROBLEM</span>
            <h2>왜 샌드박스가 필요했나</h2>
          </div>
          <p className="lg-lead">
            사용자가 채팅에 파일을 올리고 말로 요청하면, LLM이 파이썬 코드를
            짜고 그 코드를 실행해 엑셀을 만들고 고칩니다. LLM이 짠 코드가
            안전한지 실행 전에 알 수 없고, 사용자가 일부러 위험한 코드를 만들게
            하는 프롬프트를 넣을 수도 있습니다. 그래서{" "}
            <b>AI는 코드만 만들고, 실행은 떼어 낸 샌드박스에서만</b> 하게
            했습니다. 목표는 어떤 코드가 와도 서버 · DB · 다른 사용자에게 영향이
            없게 하는 것이었습니다.
          </p>
        </section>

        <figure className="lg-figure">
          <SandboxDiagram />
          <figcaption>
            구조도 — 샌드박스는 MCP 서버만 닿는 내부망에 두고, 실행마다 자기
            세션 폴더 안에 가둡니다. 모델 · DB 키는 샌드박스에 두지 않습니다.
          </figcaption>
        </figure>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>DESIGN</span>
            <h2>컨테이너 격리와 선택 이유</h2>
          </div>
          <div className="lg-grid2">
            <div className="lg-box">
              <h3>망 · 권한 — 바깥과 끊기</h3>
              <ul>
                <li>
                  인터넷 · DB · Redis와 연결되지 않는 internal 망, 같은 망에는
                  MCP 서버만 두고 토큰 인증
                </li>
                <li>
                  비루트 계정 · 읽기 전용 루트 · capability 전부 제거 · 권한
                  상승 금지
                </li>
                <li>
                  세션 폴더만 마운트, 루트 밖이나 없는 경로를 작업 폴더로 주면
                  거절
                </li>
              </ul>
            </div>
            <div className="lg-box">
              <h3>자원 · 실행 — 한 실행이 전체를 망치지 않게</h3>
              <ul>
                <li>
                  컨테이너 메모리 · CPU · 프로세스 수 한도, 실행마다 메모리
                  상한과 시간 제한
                </li>
                <li>
                  동시 실행 슬롯 — 정해 둔 시간 안에 자리가 나지 않으면 쌓아
                  두지 않고 거절
                </li>
                <li>
                  실행마다 새 프로세스 그룹으로 띄우고, 끝나면 하위 프로세스까지
                  한 번에 정리
                </li>
              </ul>
            </div>
          </div>
          <div className="lg-box soft" style={{ marginTop: 10 }}>
            <p>
              <b>왜 별도 컨테이너인가</b> — 코드 실행을 MCP 서버 안에서 하지
              않고 독립 컨테이너로 떼어 내, 샌드박스가 멈추거나 내려가도 엑셀
              작업만 실패하고 다른 기능에는 영향이 없게 했습니다. 이미지에는
              실행 API와 실행 도우미만 넣고, 모델 키 · DB 클라이언트는 넣지 않아
              안에서 코드가 무엇을 해도 꺼낼 비밀이 없게 했습니다.
            </p>
          </div>
        </section>

        <Foot n={2} />
      </section>

      {/* ───────────── 3쪽: 샌드박스 ② ───────────── */}
      <section className="lg-page">
        <div className="lg-proj-head small">
          <div>
            <p className="idx">PROJECT 01 · 이어서</p>
            <h2>21종 시험으로 찾은 문제 3가지와 실행별 Landlock</h2>
          </div>
          <span className="role">시험 · 보완</span>
        </div>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <div className="lg-grid3">
            <div className="lg-box accent">
              <h3>① 세션 파일 노출</h3>
              <p>
                세션 폴더 목록이 보여, 다른 사람이 올린 원본과 결과 파일을 읽을
                수 있었습니다.
              </p>
            </div>
            <div className="lg-box accent">
              <h3>② 토큰 노출</h3>
              <p>
                실행 코드가 실행 서버를 부르는 데 쓰는 인증 토큰을 읽을 수
                있었습니다.
              </p>
            </div>
            <div className="lg-box accent">
              <h3>③ 실행 서버 강제 종료</h3>
              <p>
                실행 서버를 종료시킬 수 있었고, 컨테이너가 내려가 모든 사용자의
                작업이 멈췄습니다.
              </p>
            </div>
          </div>
          <p className="lg-note">
            원인은 하나였습니다. 컨테이너 안의 실행 서버와 모든 실행이 같은
            계정으로 돌아, 컨테이너 격리는 바깥만 막고 실행끼리는 나누지
            못했습니다.
          </p>
        </section>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <div className="lg-sec-title">
            <span>FIX</span>
            <h2>실행마다 Landlock 으로 가두기</h2>
          </div>
          <div className="lg-box">
            <ul>
              <li>
                <b>사용자 코드 직전에 규칙을 겁니다.</b> root 권한 없이
                동작하고, 한 번 걸면 풀 수 없으며 자식 프로세스에 그대로
                이어집니다.
              </li>
              <li>
                <b>파일</b>: 자기 세션 폴더와 그 실행 전용 임시 폴더만 읽고
                쓰기, 파이썬 · 도우미 · 시스템 경로는 읽기만 허용
              </li>
              <li>
                <b>TCP</b>: 접속과 바인드를 막아, 같은 망의 MCP 서버 · 실행 서버
                API를 부르지 못하게 함
              </li>
              <li>
                <b>신호</b>: 자기 실행 밖으로 신호를 보내지 못하게 해 실행
                서버와 다른 실행을 지킴
              </li>
              <li>
                <b>켜기 방식</b>: 자동 · 필수 · 끔 3가지, 적용된 버전을 상태
                확인 API로 노출. 커널 지원 범위에 따라 막는 항목이 달라지는 것도
                확인
              </li>
            </ul>
          </div>
        </section>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <div className="lg-sec-title">
            <span>RESULT</span>
            <h2>적용 전후 비교</h2>
            <p>같은 21종 시험 · 로컬 환경 · 커널 6.18</p>
          </div>
          <table className="lg-table">
            <thead>
              <tr>
                <th style={{ width: "46%" }}>시험 항목</th>
                <th>적용 전</th>
                <th>적용 후</th>
              </tr>
            </thead>
            <tbody>
              <tr className="grp">
                <td colSpan={3}>찾은 문제 3가지</td>
              </tr>
              <tr>
                <td>다른 세션 폴더 목록 보기 · 파일 읽기</td>
                <td className="bad">보임 · 읽힘</td>
                <td className="good">막힘</td>
              </tr>
              <tr>
                <td>실행 서버 인증 토큰 읽기</td>
                <td className="bad">읽힘</td>
                <td className="good">막힘</td>
              </tr>
              <tr>
                <td>실행 서버 강제 종료</td>
                <td className="bad">종료됨 · 컨테이너 내려감</td>
                <td className="good">막힘 · 서버 정상</td>
              </tr>
              <tr className="grp">
                <td colSpan={3}>함께 막힌 항목</td>
              </tr>
              <tr>
                <td>다른 사람의 실행 종료</td>
                <td className="bad">종료됨</td>
                <td className="good">막힘 · 피해 실행 끝까지 완료</td>
              </tr>
              <tr>
                <td>실행 서버 API 직접 호출 · 공용 임시 폴더 엿보기</td>
                <td className="bad">됨</td>
                <td className="good">막힘</td>
              </tr>
              <tr className="grp">
                <td colSpan={3}>원래 막혀 있던 항목 · 기능</td>
              </tr>
              <tr>
                <td>
                  인터넷 · 다른 망 접속, 읽기 전용 영역 쓰기, root 권한,
                  fork 폭탄 등
                </td>
                <td className="same">막힘</td>
                <td className="same">막힘</td>
              </tr>
              <tr>
                <td>
                  엑셀 · 표 처리 라이브러리, 실행 도우미, 하위 파이썬 실행
                </td>
                <td className="same">정상</td>
                <td className="same">정상</td>
              </tr>
            </tbody>
          </table>
        </section>

        <div className="lg-grid2" style={{ marginTop: 12 }}>
          <div className="lg-box">
            <h3>실행 시작 지연</h3>
            <div className="lg-metric">
              <strong>약 117ms</strong>
              <p className="lg-note" style={{ marginTop: 0 }}>
                200회 순차 실행 왕복 지연 p50,
                <br />
                Landlock 적용 전후 모두
              </p>
            </div>
            <p className="lg-note">로컬 환경 · 커널 6.18 · 1회 측정</p>
          </div>
          <div className="lg-box">
            <h3>한계와 다음 과제</h3>
            <ul>
              <li>
                <b>한계</b>: 실행끼리 프로세스 수와 임시 저장 공간을 공유해, 한
                실행이 다 쓰면 다른 실행이 실패할 수 있음
              </li>
              <li>
                <b>다음</b>: 실행마다 프로세스 수 · 임시 공간 · 메모리를 따로
                두는 실행 단위 자원 격리
              </li>
              <li>
                <b>검토 방향</b>: 커널을 공유하지 않는 gVisor · microVM
              </li>
            </ul>
          </div>
        </div>

        <Foot n={3} />
      </section>

      {/* ───────────── 4쪽: EKS · 수집기 ───────────── */}
      <section className="lg-page">
        <div className="lg-proj-head">
          <div>
            <p className="idx">PROJECT 02</p>
            <h2>EKS 배포 · 운영 — AI 에이전트 서버</h2>
            <p className="sub">
              반도체 공정 지연 위험 재조정 시스템 · SKALA · SK AX 기업 연계 ·
              2026.04 – 2026.06
            </p>
          </div>
          <span className="role">배포 파이프라인 · 운영</span>
        </div>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <p className="lg-lead">
            팀의 AI 에이전트는 로컬에서 스크립트로만 돌아, 백엔드가 호출할
            서버도 배포 경로도 없었습니다. <b>이미 구성된 EKS 클러스터</b>에
            에이전트 서버를 올리고 운영했습니다. 클러스터 구조를 바꿀 권한은
            없어, 주어진 클러스터 안에서 배포와 워크로드 설정을 맡았습니다.
          </p>
          <div className="lg-grid2" style={{ marginTop: 10 }}>
            <div className="lg-box">
              <h3>서버화 · 이미지</h3>
              <ul>
                <li>
                  에이전트 그래프를 FastAPI 서버로 감싸고 상태 확인 엔드포인트
                  추가
                </li>
                <li>
                  의존성 목록을 먼저 복사해 레이어를 캐시 — 코드만 바뀌면
                  패키지를 다시 설치하지 않음
                </li>
                <li>실행에 필요한 앱 코드만 이미지에 포함</li>
              </ul>
            </div>
            <div className="lg-box">
              <h3>배포 · 워크로드 설정</h3>
              <ul>
                <li>
                  GitHub Actions: 브랜치 푸시 → 이미지 빌드 · 레지스트리 푸시 →
                  rollout restart → rollout status 로 완료까지 대기, 실패하면
                  워크플로도 실패
                </li>
                <li>
                  Deployment: 상태 확인으로 liveness · readiness 프로브, CPU ·
                  메모리 requests/limits, 키는 Secret 주입
                </li>
              </ul>
            </div>
          </div>
          <div className="lg-box soft" style={{ marginTop: 10 }}>
            <p>
              <b>결과</b> — 브랜치 머지만으로 에이전트 서버가 EKS에 배포되고,
              백엔드는 클러스터 안 Service 주소로 에이전트를 호출했습니다. 운영
              중 CPU 경합 현상이 있어 원인 파악까지 진행했습니다.
            </p>
          </div>
          <div className="lg-pills">
            <span>Kubernetes (EKS)</span>
            <span>GitHub Actions</span>
            <span>Docker</span>
            <span>FastAPI</span>
          </div>
        </section>

        <div className="lg-proj-head" style={{ marginTop: 22 }}>
          <div>
            <p className="idx">PROJECT 03</p>
            <h2>Filebeat · Metricbeat 연동과 대시보드</h2>
            <p className="sub">SK AX 제안서 AI 플랫폼 · 망분리 온프레미스</p>
          </div>
          <span className="role">수집기 연동 · 대시보드</span>
        </div>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <p className="lg-lead">
            ELK 본체(Elasticsearch · Kibana)는 이미 운영 중이었지만, 서버들의
            로그와 메트릭이 들어오지 않아 서버 상태를 한 화면에서 볼 수
            없었습니다. <b>ELK는 제가 구축하지 않았고</b>, 수집기 연동과
            대시보드를 맡았습니다.
          </p>
          <div className="lg-grid2" style={{ marginTop: 10 }}>
            <div className="lg-box">
              <h3>수집기 연동</h3>
              <ul>
                <li>
                  서버 5대에 Filebeat(로그)와 Metricbeat(호스트 · 컨테이너
                  메트릭) 설치 · 연동
                </li>
                <li>
                  사내 인증서 체계를 바꾸면 다른 서버 인증서가 깨질 위험이 있어
                  인증서는 그대로 두고, 포트 포워딩만 허용한 터널로 우회
                </li>
                <li>
                  매일 오전 메모리 · 프로세스 · 디스크 · 네트워크 점검 루틴
                </li>
              </ul>
            </div>
            <div className="lg-box">
              <h3>대시보드</h3>
              <ul>
                <li>Kibana 대시보드 8개(패널 40개) 구성</li>
                <li>운영 감시용 4개 · 사용 현황 보고용 4개로 나눔</li>
              </ul>
              <p className="lg-note">
                배운 점: 멈춘 백업은 대시보드가 아니라 저장소를 직접 열어 보다가
                찾았습니다. 백업 성공 기록도 같은 수집 경로로 보내, 기록이
                끊기면 알 수 있게 하는 것을 다음 과제로 두었습니다.
              </p>
            </div>
          </div>
          <div className="lg-pills">
            <span>Filebeat</span>
            <span>Metricbeat</span>
            <span>Kibana</span>
            <span>Linux</span>
          </div>
        </section>

        <Foot n={4} />
      </section>

      {/* ───────────── 5쪽: 스케줄링 · 백업 · 마무리 ───────────── */}
      <section className="lg-page">
        <div className="lg-proj-head">
          <div>
            <p className="idx">PROJECT 04</p>
            <h2>생산 스케줄링 Agent — 외부 Agent 연동 정합성</h2>
            <p className="sub">
              반도체 공정 지연 위험 재조정 시스템 · SKALA · SK AX 기업 연계
            </p>
          </div>
          <span className="role">Backend · Agent 연동</span>
        </div>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <p className="lg-lead">
            예측 AI가 공정 지연 위험을 주기적으로 다시 예측하고, 팀이 만든
            재조정 Agent(위험 분석 → 재조정 → 결정 요약)가 대안을 만드는
            구조에서 백엔드와 Agent 연동을 맡았습니다.
          </p>
          <div className="lg-grid2" style={{ marginTop: 10 }}>
            <div className="lg-box">
              <h3>502로 보이던 정합성 문제</h3>
              <p>
                재예측 때 위험이 새 ID로 다시 만들어지는데, 그룹은 옛 ID를 들고
                있어 Agent 호출이 실패했습니다. 실패를 의미별로 나눠 "지금
                처리할 수 없는 데이터 상태"(404 · 409)와 진짜 연동 장애(5xx)를
                구분했습니다.
              </p>
            </div>
            <div className="lg-box">
              <h3>입구와 출구에 같은 조건</h3>
              <p>
                현재 대기열에 있는 작업의 위험만 처리 대상으로 보는 같은 필터를
                그룹 생성과 재동기화 양쪽에 적용하고, 처리할 것이 없는 그룹은
                만료시켰습니다. 재조정안 생성까지 전 흐름을 검증했습니다.
              </p>
            </div>
          </div>
          <div className="lg-pills">
            <span>Spring Boot</span>
            <span>PostgreSQL</span>
            <span>External AI API</span>
          </div>
        </section>

        <div className="lg-proj-head small" style={{ marginTop: 20 }}>
          <div>
            <p className="idx">PROJECT 05</p>
            <h2>백업 · KISA 보안 점검</h2>
            <p className="sub">
              SK AX 제안서 AI 플랫폼 · 망분리 온프레미스 서버 5대
            </p>
          </div>
          <span className="role">보안 · 백업 · 운영</span>
        </div>

        <section className="lg-sec" style={{ marginTop: 12 }}>
          <div className="lg-grid2">
            <div className="lg-box">
              <h3>KISA 기준 점검</h3>
              <p>
                Docker가 게시한 포트가 호스트 방화벽을 거치지 않는 점을 확인해
                컨테이너 전용 체인에 허용 IP 규칙을 적용했습니다.{" "}
                <b>108개 항목 중 96개 개선</b>, 서비스에 지장이 있는 12개는 소명
                후 전사 배포했습니다.
              </p>
            </div>
            <div className="lg-box">
              <h3>백업 · 복구 검증</h3>
              <p>
                파일(rsnapshot) · DB 덤프 · OS 이미지(ReaR) 백업을 서버 5대에
                같은 구조로 적용하고, 파일 단위 복원과 OS 전체 복구를
                검증했습니다. 알림 없이 3주간 멈춘 백업의 원인을 찾아 "성공 기록
                확인" 방식으로 점검을 바꿨습니다.
              </p>
            </div>
          </div>
        </section>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>STACK</span>
            <h2>기술</h2>
          </div>
          <div className="lg-grid2">
            <div className="lg-box soft">
              <h3>실행 환경 · 격리</h3>
              <p>
                Docker, Linux, Landlock, 비루트 · 읽기 전용 컨테이너, 자원
                한도(rlimit · OOM 우선순위)
              </p>
            </div>
            <div className="lg-box soft">
              <h3>오케스트레이션 · 배포</h3>
              <p>Kubernetes(EKS), GitHub Actions, 컨테이너 레지스트리</p>
            </div>
            <div className="lg-box soft">
              <h3>관측 · 운영</h3>
              <p>Filebeat, Metricbeat, Kibana, rsnapshot · ReaR, iptables</p>
            </div>
            <div className="lg-box soft">
              <h3>Agent · Backend</h3>
              <p>Python, MCP, FastAPI, Spring Boot, PostgreSQL, Redis</p>
            </div>
          </div>
        </section>

        <section className="lg-closing">
          <h3>EXAONE Lab에서 하고 싶은 일</h3>
          <p>
            Agent가 만든 코드를 수많은 샌드박스에서 동시에 돌리는 환경에서는, 한
            실행이 다른 실행에 주는 영향을 줄이는 일이 곧 안정성입니다. 작은
            샌드박스에서 직접 공격해 보고 실행 단위로 가둔 경험을 바탕으로, 실행
            단위 자원 격리와 더 강한 격리 방식을 시험 결과로 비교하며 배우고
            싶습니다.
          </p>
        </section>

        <Foot n={5} />
      </section>
    </div>
  );
}
