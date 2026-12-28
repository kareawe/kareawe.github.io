import "./PortfolioLg.css";

/* LG AI연구원 EXAONE Lab · AI Sandbox Infrastructure Engineer for LLM 지원용 PDF 포트폴리오.
 * 기존 /portfolio(PortfolioPdf) 는 그대로 두고 따로 만든 사본. 인쇄(PDF로 저장)용 A4.
 * 틀: 환경 · 역할 · 규모 → 판단 → 현상 · 확인 · 근거 · 선택 · 결과 → 배운 점 → 도구별 직접 다룬 수준 */

const TOTAL = 7;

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

function Env({
  env,
  role,
  scale,
}: {
  env: string;
  role: string;
  scale: string;
}) {
  return (
    <div className="lg-env">
      <div>
        <b>환경</b>
        {env}
      </div>
      <div>
        <b>역할</b>
        {role}
      </div>
      <div>
        <b>규모 · 책임</b>
        {scale}
      </div>
    </div>
  );
}

type Step = [string, string];

function Case({
  title,
  steps,
  lesson,
}: {
  title: string;
  steps: Step[];
  lesson?: string;
}) {
  return (
    <div>
      <div className="lg-case">
        <div className="lg-case-title">{title}</div>
        {steps.map(([k, v]) => (
          <div
            className={`lg-case-row${k === "결과" ? " result" : ""}`}
            key={k}
          >
            <b>{k}</b>
            <p>{v}</p>
          </div>
        ))}
      </div>
      {lesson && (
        <div className="lg-lesson">
          <b>배운 점</b>
          {lesson}
        </div>
      )}
    </div>
  );
}

function Head({
  idx,
  title,
  sub,
  role,
}: {
  idx: string;
  title: string;
  sub: string;
  role: string;
}) {
  return (
    <div className="lg-proj-head">
      <div>
        <p className="idx">{idx}</p>
        <h2>{title}</h2>
        <p className="sub">{sub}</p>
      </div>
      <span className="role">{role}</span>
    </div>
  );
}

function Judge({ items }: { items: [string, string][] }) {
  return (
    <>
      <div className="lg-h3">
        <span>판단</span>무엇을 보고 무엇을 골랐나
      </div>
      <div className="lg-judge">
        {items.map(([t, d]) => (
          <div key={t}>
            <b>{t}</b>
            {d}
          </div>
        ))}
      </div>
    </>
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
  const run = (x: number, name: string, sess: string) => (
    <g>
      <rect
        x={x}
        y={92}
        width={100}
        height={78}
        rx={9}
        fill="#ffffff"
        stroke="#111827"
        strokeWidth={1.3}
      />
      <text
        x={x + 50}
        y={110}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill="#111827"
      >
        {name}
      </text>
      <text
        x={x + 50}
        y={126}
        textAnchor="middle"
        fontSize={9.3}
        fill="#a50034"
        fontWeight={700}
      >
        Landlock
      </text>
      <text
        x={x + 50}
        y={141}
        textAnchor="middle"
        fontSize={9.3}
        fill="#4b5563"
      >
        {sess}
      </text>
      <text
        x={x + 50}
        y={155}
        textAnchor="middle"
        fontSize={9.3}
        fill="#4b5563"
      >
        + 실행 전용 임시 폴더
      </text>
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
      {run(414, "실행 A", "세션 A 폴더")}
      {run(522, "실행 B", "세션 B 폴더")}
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
      {box(414, 212, 208, 32, "세션 폴더만 마운트")}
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
      {/* ───────────── 1쪽: 소개 · 한눈에 보기 ───────────── */}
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
              엑셀을 만드는 Agent의 샌드박스를 설계하고 운영했습니다. 망분리
              온프레미스 서버 5대의 보안 점검 · 백업 · 수집기 연동도 맡았습니다.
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
            <h2>설정이 아니라 확인한 결과로 말합니다</h2>
          </div>
          <div className="lg-box accent">
            <p>
              AI Agent 개발로 입사했지만, 맡을 사람이 없던 서버 관리와 백업
              구축을 자원해 맡았습니다. 처음 다루는 영역이라 AI가 제안한 설정을
              이해하지 못한 채 적용했다가 구조를 묻는 질문에 답하지 못한 적이
              있고, 그 뒤로는 왜 필요한지 설명할 수 있을 때만 적용합니다.
              샌드박스도 설정을 마친 뒤 악성 코드 21종을 직접 넣어 보고서야
              실행끼리는 나뉘지 않는다는 것을 알았습니다. 그래서 무엇을 확인했고
              어떤 근거로 골랐는지를 남기며 일합니다.
            </p>
          </div>
        </section>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>OVERVIEW</span>
            <h2>한눈에 보기 — 환경 · 역할 · 책임 범위</h2>
          </div>
          <table className="lg-tools">
            <thead>
              <tr>
                <th>작업</th>
                <th>환경</th>
                <th>제 역할과 책임 범위</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>01 엑셀 Agent 샌드박스</td>
                <td>사내 AI 플랫폼, 온프레미스 Docker 서버</td>
                <td>
                  설계 · 구현 · 공격 시험 · 운영. 프로토타입부터 배포까지 혼자
                  담당
                </td>
              </tr>
              <tr>
                <td>02 EKS 배포 · 운영</td>
                <td>이미 구성된 EKS 클러스터 (구조 변경 권한 없음)</td>
                <td>AI 에이전트 서버화 · 배포 파이프라인 · 워크로드 설정</td>
              </tr>
              <tr>
                <td>03 수집기 연동 · 대시보드</td>
                <td>망분리 서버 5대, 이미 운영 중이던 ELK</td>
                <td>
                  Filebeat · Metricbeat 연동, Kibana 대시보드. ELK 본체 구축은
                  하지 않음
                </td>
              </tr>
              <tr>
                <td>04 생산 스케줄링 Agent</td>
                <td>Spring Boot 백엔드 + 팀이 만든 재조정 Agent</td>
                <td>외부 Agent 연동 · 데이터 정합성 설계 (기여도 80%)</td>
              </tr>
              <tr>
                <td>05 백업 · KISA 점검</td>
                <td>망분리 온프레미스 서버 5대 + NAS</td>
                <td>KISA 기준 점검 · 백업 재설계 · 복구 검증 · 장애 대응</td>
              </tr>
            </tbody>
          </table>
        </section>

        <Foot n={1} />
      </section>

      {/* ───────────── 2쪽: 샌드박스 — 환경 · 판단 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 01 · 가장 중요한 작업"
          title="엑셀 Agent 샌드박스 — LLM이 만든 코드를 안전하게 실행하기"
          sub="사내 AI 플랫폼 · 엑셀 Agent · 2026.09 – 진행 중"
          role="설계 · 구현 · 시험 · 운영"
        />
        <Env
          env="사내 AI 플랫폼, 온프레미스 Docker 서버. 사용자가 채팅으로 요청하면 LLM이 파이썬 코드를 짜고 샌드박스에서 실행"
          role="실행 서버 · 격리 설정 · 실행 방식 · 공격 시험을 직접 설계하고 작성"
          scale="여러 사용자가 한 샌드박스를 같이 씀. 기본값은 동시 실행 8 · 메모리 6GB · CPU 4, 서버 사양에 맞춰 조정"
        />

        <p className="lg-lead" style={{ marginTop: 12 }}>
          LLM이 짠 코드가 안전한지 실행 전에 알 수 없고, 사용자가 일부러 위험한
          코드를 만들게 하는 프롬프트를 넣을 수도 있습니다. 그래서{" "}
          <b>AI는 코드만 만들고, 실행은 떼어 낸 샌드박스에서만</b> 하게
          했습니다.
        </p>

        <figure className="lg-figure">
          <SandboxDiagram />
          <figcaption>
            구조도 — 샌드박스는 MCP 서버만 닿는 내부망에 두고, 실행마다 자기
            세션 폴더 안에 가둡니다.
          </figcaption>
        </figure>

        <Judge
          items={[
            [
              "실행을 MCP 서버 안이 아니라 별도 컨테이너로",
              "샌드박스가 멈추거나 내려가도 엑셀 작업만 실패하고 다른 기능에는 영향이 없게 떼어 냈습니다.",
            ],
            [
              "샌드박스에는 꺼낼 비밀을 두지 않음",
              "이미지에는 실행 API와 실행 도우미만 넣고 모델 키 · DB 클라이언트는 넣지 않았습니다. 안에서 코드가 무엇을 해도 가져갈 키가 없게 하기 위해서입니다.",
            ],
            [
              "바깥과 끊고 권한을 최소로",
              "인터넷 · DB · Redis가 없는 internal 망, 비루트 · 읽기 전용 루트 · capability 전부 제거, 세션 폴더만 마운트. 작업 폴더가 루트 밖이거나 없으면 거절합니다.",
            ],
            [
              "한 실행이 전체를 망치지 않게",
              "실행마다 메모리 상한과 시간 제한을 두고, 동시 실행 자리가 정해 둔 시간 안에 나지 않으면 요청을 쌓지 않고 거절합니다. 끝나면 하위 프로세스까지 프로세스 그룹째 정리합니다.",
            ],
          ]}
        />

        <Foot n={2} />
      </section>

      {/* ───────────── 3쪽: 샌드박스 — 공격 시험 사례 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 01 · 문제 해결 ①"
          title="설정을 마친 샌드박스를 직접 공격해 보기"
          sub="21종 시험 → 문제 3가지 → 실행별 Landlock"
          role="시험 · 보완"
        />

        <div style={{ marginTop: 12 }}>
          <Case
            title="실행끼리는 나뉘지 않던 샌드박스"
            steps={[
              [
                "현상",
                "컨테이너는 내부망 · 비루트 · 읽기 전용으로 막았지만, 여러 사용자의 실행이 한 컨테이너를 같이 쓰는 구조에서 실행끼리도 나뉘는지는 확인한 적이 없었습니다.",
              ],
              [
                "확인",
                "운영과 같은 제한으로 띄운 샌드박스에 악성 코드 21종을 넣었습니다. 인터넷 · 다른 망 접속, 읽기 전용 영역 쓰기, root 권한, fork 폭탄은 막혔지만 ① 다른 세션의 파일 읽기 ② 실행 서버 인증 토큰 읽기 ③ 실행 서버 강제 종료(컨테이너가 내려가 모든 작업 중단) 3가지가 뚫렸습니다.",
              ],
              [
                "근거",
                "실행 서버와 모든 실행이 같은 계정으로 돌아, 파일 권한과 컨테이너 경계로는 실행끼리 나눌 수 없었습니다.",
              ],
              [
                "선택",
                "비루트 · capability 제거 설정은 그대로 두고, root 권한 없이 걸 수 있는 Landlock 규칙을 실행마다 사용자 코드 직전에 걸었습니다. 파일은 자기 세션 폴더와 실행 전용 임시 폴더만 읽고 쓰기, TCP 접속 차단, 자기 실행 밖으로 신호 차단. 커널이 지원하지 않을 때를 위해 자동 · 필수 · 끔 3가지 방식을 두고 적용 버전을 상태 확인 API로 보이게 했습니다.",
              ],
              [
                "결과",
                "같은 21종 시험에서 3가지 문제가 모두 막혔고, 엑셀 처리 · 실행 도우미 · 하위 파이썬 실행은 그대로 동작했습니다.",
              ],
            ]}
          />
        </div>

        <div className="lg-h3">
          <span>결과</span>적용 전후 비교
          <small style={{ fontSize: 10, color: "#6b7280", fontWeight: 500 }}>
            같은 21종 시험 · 로컬 환경 · 커널 6.18
          </small>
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
            <tr>
              <td>
                인터넷 · 다른 망 접속, 읽기 전용 영역 쓰기, root 권한, fork 폭탄
                등
              </td>
              <td className="same">막힘</td>
              <td className="same">막힘</td>
            </tr>
            <tr>
              <td>엑셀 · 표 처리 라이브러리, 실행 도우미, 하위 파이썬 실행</td>
              <td className="same">정상</td>
              <td className="same">정상</td>
            </tr>
          </tbody>
        </table>

        <div className="lg-grid2" style={{ marginTop: 10 }}>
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
        <div className="lg-lesson">
          <b>배운 점</b>설정 목록만으로는 격리를 말할 수 없었습니다. 같은 시험을
          적용 전후에 똑같이 돌려야 무엇이 막혔고 무엇이 남았는지 나눠 말할 수
          있었습니다.
        </div>

        <Foot n={3} />
      </section>

      {/* ───────────── 4쪽: 샌드박스 — 운영 장애 · 반복 실패 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 01 · 문제 해결 ② ③"
          title="운영에서 만난 실행 장애와 반복 실패"
          sub="원인이 겹친 권한 장애 · 9분씩 헛돌던 재시도"
          role="장애 대응 · 개선"
        />

        <div style={{ marginTop: 12 }}>
          <Case
            title="운영 배포 후 코드 실행이 전부 실패 — 원인 3개가 겹친 장애"
            steps={[
              [
                "현상",
                '운영 서버에서 엑셀 작업이 코드 실행 단계에서 모두 실패했고, 샌드박스는 "허용 경로 밖"이라며 거절했습니다. 개발 서버에서는 첨부 파일 하나로 7분 넘게 돌며 토큰 90만 개를 쓴 뒤 권한 오류로 끝났습니다.',
              ],
              [
                "확인",
                "기능 스위치로 운영 엑셀부터 꺼서 영향을 막고, 샌드박스 계정 권한을 그대로 재현해 원인을 하나씩 분리했습니다.",
              ],
              [
                "근거",
                "① 세션 폴더를 상대 경로로 넘겨 샌드박스 작업 폴더 기준으로 다른 곳을 가리킴 ② NAS(NFS) 상위 폴더의 그룹 권한 때문에 샌드박스 계정이 지나가지 못해 Stale file handle 반환 ③ 업로드 쪽 umask 0027 로 원본이 root 전용으로 저장돼 샌드박스가 읽지 못함",
              ],
              [
                "선택",
                "경로 절대화 · 컨테이너 보조 그룹 추가 · 입력 파일 권한 수정을 각각 따로 반영하고, 원인마다 회귀 테스트를 추가했습니다.",
              ],
              [
                "결과",
                "개발 서버와 검증 환경에서 엑셀 · PDF · PPT 입력 4개 시나리오 결과 생성, 권한 오류 0건을 확인했습니다.",
              ],
            ]}
            lesson='권한 문제는 "되는 계정"이 아니라 "실제로 실행하는 계정"으로 재현해야 원인이 보입니다.'
          />
        </div>

        <div style={{ marginTop: 14 }}>
          <Case
            title="큰 작업이 매번 9분씩 헛돌다 실패 — 반복되던 실패 개선"
            steps={[
              [
                "현상",
                "RFP 원본 23개를 다시 읽는 큰 작업이 4번 연속 실패했습니다. 매번 8~10분 뒤 파일 없이 오류로 끝났습니다.",
              ],
              [
                "확인",
                "AI 응답 1회가 180초 제한을 넘자 SDK 자동 재시도가 같은 요청을 3번 보내 9분을 썼습니다. 같은 날 DNS 일시 장애로 접속 실패도 겹쳐 있었습니다.",
              ],
              [
                "근거",
                "자동 재시도 3번이 모두 같은 시간 초과로 끝나, 시간 초과를 다시 보내는 것은 시간만 쓰고 있었습니다.",
              ],
              [
                "선택",
                "SDK 자동 재시도를 끄고 접속 실패 · 429 · 5xx만 3/10/20초 간격으로 재시도, 시간 초과는 재시도하지 않게 했습니다. 호출 1회의 대기 시간을 남은 작업 시간에 맞추고(120~600초), 중간에 실패해도 이미 저장된 파일은 안내와 함께 전달합니다.",
              ],
              [
                "결과",
                "PDF 4개(스캔 2개)와 엑셀 3개로 9시트를 만드는 작업이 576초 · 도구 20회로 정상 완료됐습니다. 끊김 대응 경로는 실측에서 발생하지 않아 단위 테스트로 검증했습니다.",
              ],
            ]}
          />
        </div>

        <Foot n={4} />
      </section>

      {/* ───────────── 5쪽: EKS · 수집기 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 02"
          title="EKS 배포 · 운영 — AI 에이전트 서버"
          sub="반도체 공정 지연 위험 재조정 시스템 · SKALA · SK AX 기업 연계 · 2026.04 – 2026.06"
          role="배포 파이프라인 · 운영"
        />
        <Env
          env="이미 구성된 EKS 클러스터. 클러스터 구조를 바꿀 권한은 없음"
          role="팀의 AI 에이전트를 서버로 만들고, 이미지 · 배포 파이프라인 · 워크로드 설정을 맡음"
          scale="팀 프로젝트. 주어진 클러스터 안에서 배포와 워크로드 설정까지"
        />
        <Judge
          items={[
            [
              "로컬 스크립트를 호출 가능한 서버로",
              "에이전트가 로컬 스크립트로만 돌아 백엔드가 부를 곳이 없었습니다. FastAPI 서버로 감싸고 상태 확인 엔드포인트를 두었습니다.",
            ],
            [
              "코드만 바뀌면 패키지를 다시 설치하지 않게",
              "의존성 목록을 먼저 복사해 레이어를 캐시하고, 실행에 필요한 앱 코드만 이미지에 넣었습니다.",
            ],
            [
              "배포 실패가 워크플로 실패로 드러나게",
              "GitHub Actions: 이미지 빌드 · 레지스트리 푸시 → rollout restart → rollout status로 완료까지 기다려, 실패하면 워크플로도 실패합니다.",
            ],
            [
              "워크로드 설정",
              "상태 확인으로 liveness · readiness 프로브, CPU · 메모리 requests/limits, 키는 Secret으로 주입했습니다.",
            ],
          ]}
        />
        <div className="lg-box soft" style={{ marginTop: 8 }}>
          <p>
            <b>결과</b> — 브랜치 머지만으로 에이전트 서버가 EKS에 배포되고,
            백엔드는 클러스터 안 Service 주소로 에이전트를 호출했습니다. 운영 중
            CPU 경합 현상이 있어 원인 파악까지 진행했습니다.
          </p>
        </div>

        <div style={{ marginTop: 20 }}>
          <Head
            idx="PROJECT 03"
            title="Filebeat · Metricbeat 연동과 대시보드"
            sub="SK AX 제안서 AI 플랫폼 · 망분리 온프레미스"
            role="수집기 연동 · 대시보드"
          />
        </div>
        <Env
          env="망분리 서버 5대. ELK 본체(Elasticsearch · Kibana)는 이미 운영 중"
          role="수집기 설치 · 연동과 대시보드 구성. ELK 본체는 구축하지 않음"
          scale="서버 5대, Kibana 대시보드 8개(패널 40개)"
        />
        <Judge
          items={[
            [
              "서버 상태를 한 화면에",
              "ELK는 있었지만 서버들의 로그와 메트릭이 들어오지 않았습니다. 서버 5대에 Filebeat(로그)와 Metricbeat(호스트 · 컨테이너 메트릭)를 설치 · 연동했습니다.",
            ],
            [
              "인증서는 건드리지 않고 우회",
              "사내 인증서 체계를 바꾸면 다른 서버 인증서가 깨질 위험이 있어 그대로 두고, 포트 포워딩만 허용한 터널로 보냈습니다.",
            ],
            [
              "보는 사람에 따라 대시보드를 나눔",
              "대시보드 8개를 운영 감시용 4개, 사용 현황 보고용 4개로 나눴습니다.",
            ],
            [
              "매일 아침 점검",
              "메모리 · 프로세스 · 디스크 · 네트워크를 매일 오전에 확인하는 루틴을 만들었습니다.",
            ],
          ]}
        />
        <div className="lg-lesson">
          <b>배운 점</b>3주간 멈춘 백업은 대시보드가 아니라 저장소를 직접 열어
          보다가 찾았습니다. 백업 성공 기록도 같은 수집 경로로 보내, 기록이
          끊기면 알 수 있게 하는 것을 다음 과제로 두었습니다.
        </div>

        <Foot n={5} />
      </section>

      {/* ───────────── 6쪽: 스케줄링 · 백업 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 04"
          title="생산 스케줄링 Agent — 외부 Agent 연동 정합성"
          sub="반도체 공정 지연 위험 재조정 시스템 · SKALA · SK AX 기업 연계"
          role="Backend · Agent 연동"
        />
        <Env
          env="예측 AI가 공정 지연 위험을 주기적으로 다시 예측하고, 팀이 만든 재조정 Agent가 대안을 만드는 구조"
          role="Spring Boot 백엔드와 외부 Agent 연동 · 데이터 정합성 설계"
          scale="팀 프로젝트, 기여도 80%"
        />
        <div style={{ marginTop: 10 }}>
          <Case
            title="502로 보이던 실패 — 사실은 정합성 문제"
            steps={[
              [
                "현상",
                "재조정 Agent 호출이 502로 실패해 연동 장애처럼 보였습니다.",
              ],
              [
                "확인",
                "실패 응답을 나눠 보니 404는 사라진 위험, 409는 대기열을 떠난 작업이었습니다. 재예측 때 위험이 새 ID로 다시 만들어지는데, 그룹은 옛 ID를 그대로 들고 있었습니다.",
              ],
              [
                "근거",
                '서버 장애가 아니라 "보낸 데이터가 지금 시점과 맞지 않는다"는 신호였습니다.',
              ],
              [
                "선택",
                '404 · 409는 "지금 처리할 수 없는 데이터 상태"(409 + 사유)로, 진짜 5xx만 연동 장애(502)로 올렸습니다. 현재 대기열에 있는 작업의 위험만 처리 대상으로 보는 같은 필터를 그룹 생성과 재동기화 양쪽에 걸고, 처리할 것이 없는 그룹은 만료시켰습니다.',
              ],
              [
                "결과",
                "502 남발이 사라져 로그에서 장애와 데이터 상태를 구분할 수 있게 됐고, 재조정안 생성까지 전 흐름을 검증했습니다.",
              ],
            ]}
          />
        </div>

        <div style={{ marginTop: 16 }}>
          <Head
            idx="PROJECT 05"
            title="백업 · KISA 보안 점검"
            sub="SK AX 제안서 AI 플랫폼 · 망분리 온프레미스"
            role="보안 · 백업 · 운영"
          />
        </div>
        <Env
          env="망분리 온프레미스 서버 5대 + NAS, 인터넷 없음, 추가 예산 없음"
          role="KISA 기준 점검, 백업 재설계 · 복구 검증 · 장애 대응"
          scale="108개 점검 항목, 서버 5대, 서버마다 복구 시점 17개"
        />
        <Judge
          items={[
            [
              "KISA: 고칠 것과 소명할 것을 나눔",
              "Docker가 게시한 포트는 호스트 방화벽을 거치지 않아 컨테이너 전용 체인에 허용 IP 규칙을 걸었습니다. 108개 중 96개 개선, 바로 고치면 서비스에 지장이 있는 12개는 소명 후 전사 배포했습니다.",
            ],
            [
              "백업: push · 덤프 · 4시간",
              "서버가 NAS에 쓰기만 하는 push로 NAS가 침해돼도 서버로 번지지 않게 하고, DB는 깨진 사본을 막으려 덤프로만, 주기는 반나절 손실을 허용 범위로 보고 4시간으로 정했습니다. 파일 복원과 OS 전체 복구까지 검증했습니다.",
            ],
          ]}
        />
        <div style={{ marginTop: 8 }}>
          <Case
            title="알림 없이 3주간 멈춘 백업"
            steps={[
              [
                "현상",
                "NAS에 최신 백업이 없었고, 실패 알림도 백업 로그의 오류도 없었습니다.",
              ],
              [
                "확인",
                "시스템 저널에 비밀번호 만료 메시지만 남아 예약 작업이 시작조차 못 하고 있었고, NAS 업데이트 후 암호화 폴더가 연결되지 않아 전송도 실패했습니다. 고친 뒤 백업을 직접 열어 보다 DB 덤프가 1.8GB(정상 약 25GB)인 것을 추가로 찾았습니다.",
              ],
              [
                "근거",
                "약 70분 걸리는 덤프가 끝나기 전에 스냅샷이 복사를 시작하는 시각 충돌이었습니다.",
              ],
              [
                "선택",
                '비밀번호 만료일을 관리 대상에 넣고, 덤프가 끝난 뒤 스냅샷이 돌도록 시각을 다시 배치했습니다. 작업이 시작조차 안 되면 실패 알림도 없으므로, 매일 "성공 기록이 들어왔는지"를 확인하는 방식으로 바꿨습니다.',
              ],
              [
                "결과",
                "서버 5대 전송 재개, 완성본 덤프 확인. 장애 기간에 빠진 백업은 복구할 수 없어 장애 이력에 그대로 남겼습니다.",
              ],
            ]}
          />
        </div>

        <Foot n={6} />
      </section>

      {/* ───────────── 7쪽: 학습 · 도구 ───────────── */}
      <section className="lg-page">
        <div className="lg-sec-title" style={{ marginBottom: 6 }}>
          <span>LEARNING</span>
          <h2>처음 접한 영역을 익힌 방식과 시행착오</h2>
        </div>
        <div className="lg-grid2">
          <div className="lg-box">
            <h3>설명할 수 있을 때만 적용</h3>
            <p>
              처음 맡은 서버 영역이라 AI가 제안한 설정을 충분히 이해하지 못한 채
              적용했고, 구조를 묻는 질문에 제대로 답하지 못했습니다. 그 뒤로
              설정 하나마다 왜 필요한지 설명할 수 있을 때만 적용하고, 명령어로
              확인한 값과 전달받은 값을 나눠 기록합니다.
            </p>
          </div>
          <div className="lg-box">
            <h3>AI의 답은 가설로</h3>
            <p>
              로그인 장애 때 AI가 인증 서버 ID 설정을 원인으로 지목했지만, 같은
              설정 그대로 로그인에 성공한 백엔드 로그를 찾아 원인이 아님을
              확인했습니다. 끝까지 따라가 진짜 원인인 서버 시계 문제를
              찾았습니다.
            </p>
          </div>
          <div className="lg-box">
            <h3>첫 백업 설계를 버린 이유</h3>
            <p>
              처음에는 NAS에서 백업 세대를 관리하려 했지만, rsnapshot은 첫
              단계를 1세대로 두고 뒤 단계를 이어 붙일 수 없어 세대 관리를 서버로
              옮겼습니다. 제외 경로 앞에 /를 빼면 모든 하위 tmp 폴더가
              제외된다는 것도 직접 확인했습니다.
            </p>
          </div>
          <div className="lg-box">
            <h3>보안 조치도 변경이다</h3>
            <p>
              보안 조치로 설정 폴더 권한을 좁힌 뒤, 그 권한으로 돌던 비root 시간
              동기화 서비스가 조용히 멈춰 로그인 장애로 이어졌습니다. 권한을
              되돌리지 않고 해당 서비스 계정에만 필요한 권한을 주었고, 이후
              권한을 좁히면 그 권한으로 도는 서비스부터 서비스 계정으로
              확인합니다.
            </p>
          </div>
        </div>

        <section className="lg-sec">
          <div className="lg-sec-title" style={{ marginBottom: 6 }}>
            <span>TOOLS</span>
            <h2>도구별로 무엇을 해결했고 어디까지 직접 다뤘나</h2>
          </div>
          <table className="lg-tools">
            <thead>
              <tr>
                <th>도구</th>
                <th>무엇을 해결했나</th>
                <th>직접 다룬 수준</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Docker</td>
                <td>
                  LLM 코드 실행을 내부망 · 비루트 · 읽기 전용 · 자원 한도
                  컨테이너로 격리
                </td>
                <td>이미지 · 실행 서버 · 컨테이너 설정 직접 작성, 서버 반영</td>
              </tr>
              <tr>
                <td>Landlock</td>
                <td>같은 계정의 실행끼리 세션 파일 · 신호 · TCP 접속 차단</td>
                <td>
                  시스템 콜을 직접 호출하는 모듈 작성, 커널 지원 버전별 동작
                  시험
                </td>
              </tr>
              <tr>
                <td>Linux 프로세스 · 자원</td>
                <td>
                  실행별 메모리 상한, 다른 실행의 프로세스 정보 노출 차단, 하위
                  프로세스 정리
                </td>
                <td>rlimit · prctl · OOM 우선순위 · 프로세스 그룹 직접 구현</td>
              </tr>
              <tr>
                <td>Kubernetes (EKS)</td>
                <td>AI 에이전트 서버 배포와 상태 확인 · 자원 설정</td>
                <td>
                  주어진 클러스터에서 Deployment · 프로브 · requests/limits ·
                  Secret 설정. 클러스터 구성은 하지 않음
                </td>
              </tr>
              <tr>
                <td>GitHub Actions</td>
                <td>
                  머지만으로 빌드 · 푸시 · 배포, 배포 실패를 워크플로 실패로
                </td>
                <td>워크플로 직접 작성</td>
              </tr>
              <tr>
                <td>Filebeat · Metricbeat · Kibana</td>
                <td>서버 5대 로그 · 메트릭을 한 화면에서 확인</td>
                <td>
                  수집기 설치 · 연동, 대시보드 8개 구성. ELK 본체 구축은 하지
                  않음
                </td>
              </tr>
              <tr>
                <td>rsnapshot · rsync · ReaR · pg_dump</td>
                <td>NAS 장애가 서버로 번지지 않는 백업과 OS 복구</td>
                <td>
                  구조 설계 · 서버 5대 적용 · 파일 복원과 OS 전체 복구 테스트
                </td>
              </tr>
              <tr>
                <td>iptables</td>
                <td>Docker 게시 포트에 허용 IP 적용 (KISA 점검)</td>
                <td>컨테이너 전용 체인 규칙 직접 적용</td>
              </tr>
              <tr>
                <td>Python · MCP · Spring Boot</td>
                <td>엑셀 Agent와 실행 서버, 외부 Agent 연동 백엔드</td>
                <td>직접 구현</td>
              </tr>
            </tbody>
          </table>
        </section>

        <Foot n={7} />
      </section>
    </div>
  );
}
