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
        <span>판단</span>결정한 내용과 이유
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
        <tspan fontSize={7.6} fontWeight={500}>
          {" "}
          (로컬 검증 단계)
        </tspan>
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
      {/* ───────────── 1쪽: 소개 · 작업 요약 ───────────── */}
      <section className="lg-page">
        <header className="lg-hero">
          <div>
            <p className="lg-eyebrow">LG AI RESEARCH · EXAONE LAB</p>
            <h1>
              LLM이 생성한 코드를
              <br />
              <em>격리해 실행하는 샌드박스</em>를
              <br />
              설계하고 시험한 김민재입니다.
            </h1>
            <p className="lg-hero-desc">
              애커튼테크놀로지서비스 소속으로 SK AX 제안서 AI를 개발했습니다.
              엑셀 Agent가 생성한 파이썬 코드를 실행하는 샌드박스를 설계하고
              운영했으며, 망분리 온프레미스 서버 5대의 보안 점검, 백업, 로그
              수집기 연동을 맡았습니다.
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
              컨테이너 격리, 실행 단위 격리
              <br />
              Kubernetes(EKS) 배포
              <br />
              로그·메트릭 수집과 대시보드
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
            <h2>핵심 성과</h2>
          </div>
          <div className="lg-grid3">
            <div className="lg-box accent">
              <h3>실행 간 격리 보완</h3>
              <p>
                21개 항목 격리 시험에서 실행 간 파일·프로세스 격리가 부족한
                문제를 확인했습니다. 실행마다 Landlock 규칙을 적용한 뒤 같은
                시험에서 모두 차단됐습니다. (로컬 검증 단계)
              </p>
            </div>
            <div className="lg-box accent">
              <h3>코드 실행 장애 원인 분리</h3>
              <p>
                운영 배포 후 코드 실행이 모두 실패한 장애를 경로, NFS 그룹 권한,
                umask 세 원인으로 나눠 각각 수정했습니다. 개발 서버와 검증
                환경에서 권한 오류 0건을 확인했습니다.
              </p>
            </div>
            <div className="lg-box accent">
              <h3>서버 보안 점검과 백업</h3>
              <p>
                KISA 기준 108개 항목 중 96개를 개선했습니다. 백업 구조를 다시
                설계하고 파일 복원과 OS 전체 복구를 검증했습니다.
              </p>
            </div>
          </div>
        </section>

        <section className="lg-sec">
          <div className="lg-sec-title">
            <span>OVERVIEW</span>
            <h2>작업 요약</h2>
          </div>
          <table className="lg-tools">
            <thead>
              <tr>
                <th>작업</th>
                <th>환경</th>
                <th>역할과 책임 범위</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>01 엑셀 Agent 샌드박스</td>
                <td>사내 AI 플랫폼, 온프레미스 Docker 서버</td>
                <td>
                  설계, 구현, 격리 시험, 운영. 프로토타입부터 배포까지 단독 담당
                </td>
              </tr>
              <tr>
                <td>02 EKS 배포</td>
                <td>이미 구성된 EKS 클러스터 (구조 변경 권한 없음)</td>
                <td>
                  AI 에이전트 서버화, 배포 파이프라인, 워크로드 설정, 외부 Agent
                  연동 (기여도 80%)
                </td>
              </tr>
              <tr>
                <td>03 수집기 연동, 대시보드</td>
                <td>망분리 서버 5대, 이미 운영 중이던 ELK</td>
                <td>
                  Filebeat, Metricbeat 연동과 Kibana 대시보드 구성. ELK 본체
                  구축은 하지 않음
                </td>
              </tr>
              <tr>
                <td>04 백업, KISA 점검</td>
                <td>망분리 온프레미스 서버 5대와 NAS</td>
                <td>KISA 기준 점검, 백업 재설계, 복구 검증, 장애 대응</td>
              </tr>
            </tbody>
          </table>
        </section>

        <Foot n={1} />
      </section>

      {/* ───────────── 2쪽: 샌드박스 — 환경 · 설계 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 01"
          title="엑셀 Agent 코드 실행 샌드박스"
          sub="사내 AI 플랫폼 · 엑셀 Agent · 2026.09 – 진행 중"
          role="설계, 구현, 시험, 운영"
        />
        <Env
          env="사내 AI 플랫폼, 온프레미스 Docker 서버. 사용자 요청을 받으면 LLM이 파이썬 코드를 생성하고 샌드박스에서 실행합니다."
          role="실행 서버, 격리 설정, 실행 방식, 격리 시험을 직접 설계하고 구현"
          scale="여러 사용자가 샌드박스 하나를 공유. 기본값은 동시 실행 8, 메모리 6GB, CPU 4이며 서버 사양에 맞춰 조정"
        />

        <p className="lg-lead" style={{ marginTop: 12 }}>
          LLM이 생성한 코드는 실행 전에 안전한지 판단할 수 없고, 사용자가
          프롬프트로 위험한 코드를 유도할 수도 있습니다. 그래서{" "}
          <b>코드 생성은 MCP 서버에서, 실행은 별도 샌드박스 컨테이너에서만</b>{" "}
          하도록 나눴습니다.
        </p>

        <figure className="lg-figure">
          <SandboxDiagram />
          <figcaption>
            구조도. 샌드박스는 MCP 서버만 접근할 수 있는 내부망에 두고, 각
            실행은 자기 세션 폴더에만 접근합니다.
          </figcaption>
        </figure>

        <Judge
          items={[
            [
              "MCP 서버와 별도 컨테이너로 분리",
              "샌드박스가 멈추거나 종료돼도 엑셀 작업만 실패하고 다른 기능에는 영향이 없도록 분리했습니다.",
            ],
            [
              "이미지에서 모델 키와 DB 클라이언트 제외",
              "이미지에는 실행 API와 실행 도우미만 넣었습니다. 샌드박스 안에서 실행된 코드가 모델 키나 DB 접속 수단을 얻지 못하게 하기 위해서입니다.",
            ],
            [
              "네트워크 차단과 권한 축소",
              "인터넷, DB, Redis에 연결되지 않는 internal 망에서 비루트 계정, 읽기 전용 루트, capability 전부 제거 상태로 실행합니다. 세션 폴더만 마운트하고, 작업 폴더가 허용 경로 밖이거나 없으면 실행을 거절합니다.",
            ],
            [
              "실행마다 시간과 메모리 상한",
              "실행마다 메모리 상한과 시간 제한을 둡니다. 정해 둔 시간 안에 동시 실행 자리가 나지 않으면 대기열에 쌓지 않고 거절하고, 실행이 끝나면 하위 프로세스까지 프로세스 그룹 단위로 정리합니다.",
            ],
          ]}
        />

        <Foot n={2} />
      </section>

      {/* ───────────── 3쪽: 샌드박스 — 격리 시험 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 01 · 문제 해결 1"
          title="격리 시험과 Landlock 적용"
          sub="21개 항목 격리 시험, 실행 간 파일·프로세스 격리 부족 확인, 실행별 Landlock 적용 (로컬 검증 단계)"
          role="시험, 보완"
        />

        <div style={{ marginTop: 12 }}>
          <Case
            title="실행 간 파일·프로세스 격리가 부족한 문제"
            steps={[
              [
                "현상",
                "컨테이너 단위로는 내부망, 비루트, 읽기 전용 설정을 적용했지만, 여러 사용자의 실행이 한 컨테이너를 공유할 때 실행 간에도 격리되는지는 확인하지 않은 상태였습니다.",
              ],
              [
                "확인",
                "운영 설정 기준, 메모리만 3GB로 축소한 로컬 환경에서 21개 항목 격리 시험을 했습니다. 인터넷과 다른 망 접속, 읽기 전용 영역 쓰기, root 권한 획득은 차단됐지만, 한 실행이 다른 실행의 파일에 접근하거나 프로세스를 제어하는 것은 막히지 않았습니다.",
              ],
              [
                "근거",
                "실행 서버와 모든 실행이 같은 계정으로 동작해서, 파일 권한이나 컨테이너 경계로는 실행 간 접근을 막을 수 없었습니다.",
              ],
              [
                "선택",
                "비루트, capability 제거 설정은 유지하고, root 권한 없이 적용할 수 있는 Landlock 규칙을 실행마다 사용자 코드 직전에 걸었습니다. 파일 접근은 자기 세션 폴더와 실행 전용 임시 폴더로 제한하고, TCP 접속과 자기 실행 밖으로 보내는 신호를 차단했습니다. 커널이 지원하지 않는 경우를 위해 자동, 필수, 끔 세 가지 모드를 두고, 적용된 버전을 상태 확인 API에서 볼 수 있게 했습니다. 현재 로컬 검증 단계입니다.",
              ],
              [
                "결과",
                "같은 21개 항목 격리 시험에서 실행 간 파일 접근과 프로세스 제어가 모두 차단됐고, 엑셀 처리, 실행 도우미, 하위 파이썬 실행은 정상 동작했습니다.",
              ],
            ]}
          />
        </div>

        <div className="lg-h3">
          <span>결과</span>적용 전후 비교
          <small style={{ fontSize: 10, color: "#6b7280", fontWeight: 500 }}>
            같은 21개 항목 격리 시험 · 로컬 환경(메모리 3GB) · 커널 6.18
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
              <td>실행 간 파일 접근</td>
              <td className="bad">가능</td>
              <td className="good">막힘</td>
            </tr>
            <tr>
              <td>실행 간 프로세스 제어</td>
              <td className="bad">가능</td>
              <td className="good">막힘</td>
            </tr>
            <tr>
              <td>네트워크 접속</td>
              <td className="same">막힘</td>
              <td className="same">막힘</td>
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
                Landlock 적용 전후 동일
              </p>
            </div>
            <p className="lg-note">로컬 환경 · 커널 6.18 · 1회 측정</p>
          </div>
          <div className="lg-box">
            <h3>한계와 다음 과제</h3>
            <ul>
              <li>
                <b>한계</b>: 실행 간에 프로세스 수와 임시 저장 공간을 공유해서,
                한 실행이 모두 쓰면 다른 실행이 실패할 수 있습니다.
              </li>
              <li>
                <b>한계</b>: Landlock 신호 차단은 커널 6.12 이상에서만 적용되고,
                그 미만에서는 빠집니다.
              </li>
              <li>
                <b>다음 과제</b>: 실행마다 프로세스 수, 임시 공간, 메모리를 따로
                두는 실행 단위 자원 격리
              </li>
              <li>
                <b>검토 방향</b>: 커널을 공유하지 않는 gVisor, microVM
              </li>
            </ul>
          </div>
        </div>
        <div className="lg-lesson">
          <b>배운 점</b>설정을 적용한 것만으로는 격리됐다고 판단할 수
          없었습니다. 적용 전후에 같은 시험을 실행해 차단된 항목과 남은 항목을
          구분했습니다.
        </div>

        <Foot n={3} />
      </section>

      {/* ───────────── 4쪽: 샌드박스 — 장애 · 재시도 · 처리량 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 01 · 문제 해결 2, 3"
          title="코드 실행 장애와 재시도 실패 대응"
          sub="권한 장애(원인 3개), LLM 호출 재시도, 동시 실행 처리량 측정"
          role="장애 대응"
        />

        <div style={{ marginTop: 12 }}>
          <Case
            title="운영 배포 후 코드 실행 전체 실패 (원인 3개)"
            steps={[
              [
                "현상",
                '운영 서버에서 엑셀 작업이 코드 실행 단계에서 모두 실패했고, 샌드박스는 "허용 경로 밖"이라는 이유로 실행을 거절했습니다. 개발 서버에서는 첨부 파일 하나로 7분 넘게 실행되며 토큰 90만 개를 사용한 뒤 권한 오류로 끝났습니다.',
              ],
              [
                "확인",
                "기능 스위치로 운영 엑셀 기능을 먼저 끄고, 샌드박스 계정의 권한을 그대로 재현해 원인을 하나씩 분리했습니다.",
              ],
              [
                "근거",
                "① 세션 폴더를 상대 경로로 전달해 샌드박스 작업 폴더 기준으로 다른 위치를 가리킴 ② NAS(NFS) 상위 폴더의 그룹 권한 때문에 샌드박스 계정이 경로를 통과하지 못해 Stale file handle 반환 ③ 업로드 쪽 umask 0027로 원본 파일이 root 전용 권한으로 저장돼 샌드박스가 읽지 못함",
              ],
              [
                "선택",
                "경로 절대화, 컨테이너 보조 그룹 추가, 입력 파일 권한 수정을 각각 따로 반영하고 원인별로 회귀 테스트를 추가했습니다.",
              ],
              [
                "결과",
                "개발 서버와 검증 환경에서 엑셀, PDF, PPT 입력 4개 시나리오의 결과 생성과 권한 오류 0건을 확인했습니다.",
              ],
            ]}
            lesson="권한 문제는 실제로 코드를 실행하는 계정으로 재현해야 원인을 찾을 수 있었습니다."
          />
        </div>

        <div style={{ marginTop: 14 }}>
          <Case
            title="대용량 작업 반복 실패 (시간 초과 재시도 제거)"
            steps={[
              [
                "현상",
                "RFP 원본 23개를 다시 읽는 작업이 4번 연속 실패했습니다. 매번 8~10분 뒤 결과 파일 없이 오류로 끝났습니다.",
              ],
              [
                "확인",
                "LLM 응답 1회가 180초 제한을 넘자 SDK 자동 재시도가 같은 요청을 3번 보내 약 9분이 걸렸습니다. 같은 날 DNS 일시 장애로 인한 접속 실패도 있었습니다.",
              ],
              [
                "근거",
                "재시도 3번이 모두 같은 시간 초과로 끝났기 때문에, 시간 초과를 재시도하는 것은 대기 시간만 늘리고 있었습니다.",
              ],
              [
                "선택",
                "SDK 자동 재시도를 끄고, 접속 실패, 429, 5xx만 3/10/20초 간격으로 재시도하도록 바꿨습니다.",
              ],
              [
                "결과",
                "시간 초과가 난 요청을 같은 내용으로 반복해 보내던 재시도를 없앴습니다.",
              ],
            ]}
          />
        </div>

        <div className="lg-h3">
          <span>측정</span>동시 실행 수별 처리량
          <small style={{ fontSize: 10, color: "#6b7280", fontWeight: 500 }}>
            Landlock 켬 · 로컬 환경 · 단계별 48건 · 1회 측정
          </small>
        </div>
        <table className="lg-table">
          <thead>
            <tr>
              <th>동시 실행</th>
              <th>처리량 (건/초)</th>
              <th>p95 지연 (ms)</th>
              <th>실패</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>2.09</td>
              <td>553</td>
              <td>0 / 48</td>
            </tr>
            <tr>
              <td>2</td>
              <td>3.60</td>
              <td>669</td>
              <td>0 / 48</td>
            </tr>
            <tr>
              <td>4</td>
              <td>5.15</td>
              <td>875</td>
              <td>0 / 48</td>
            </tr>
            <tr>
              <td>8</td>
              <td>3.27</td>
              <td>3,067</td>
              <td>0 / 48</td>
            </tr>
            <tr>
              <td>16</td>
              <td>3.28</td>
              <td>6,085</td>
              <td>0 / 48</td>
            </tr>
          </tbody>
        </table>
        <p className="lg-note">
          동시 실행 8부터 처리량이 4일 때보다 낮습니다. 하락 원인은 확인
          전입니다.
        </p>

        <Foot n={4} />
      </section>

      {/* ───────────── 5쪽: EKS · 수집기 ───────────── */}
      <section className="lg-page">
        <Head
          idx="PROJECT 02"
          title="AI 에이전트 서버 EKS 배포"
          sub="반도체 공정 지연 위험 재조정 시스템 · SKALA · SK AX 기업 연계 · 2026.04 – 2026.06"
          role="배포 파이프라인, Agent 연동"
        />
        <Env
          env="이미 구성된 EKS 클러스터. 클러스터 구조를 바꿀 권한은 없었습니다."
          role="팀 AI 에이전트의 서버화, 이미지, 배포 파이프라인, 워크로드 설정, Spring Boot 백엔드의 외부 Agent 연동"
          scale="팀 프로젝트, 기여도 80%. 주어진 클러스터 안에서 배포와 워크로드 설정까지"
        />
        <Judge
          items={[
            [
              "에이전트를 FastAPI 서버로 전환",
              "에이전트가 로컬 스크립트로만 실행돼 백엔드에서 호출할 수 없었습니다. FastAPI 서버로 감싸고 상태 확인 엔드포인트를 추가했습니다.",
            ],
            [
              "Docker 레이어 캐시",
              "의존성 목록을 먼저 복사해 레이어를 캐시하고, 실행에 필요한 앱 코드만 이미지에 넣었습니다. 코드만 바뀌면 패키지를 다시 설치하지 않습니다.",
            ],
            [
              "배포 완료까지 확인하는 워크플로",
              "GitHub Actions에서 이미지 빌드, 레지스트리 푸시, rollout restart 후 rollout status로 배포 완료를 기다립니다. 배포가 실패하면 워크플로도 실패합니다.",
            ],
            [
              "워크로드 설정",
              "상태 확인 엔드포인트로 liveness, readiness 프로브를 걸고 CPU, 메모리 requests/limits를 지정했습니다. 키는 Secret으로 주입했습니다.",
            ],
          ]}
        />
        <div className="lg-box soft" style={{ marginTop: 8 }}>
          <p>
            <b>결과</b>: 브랜치를 머지하면 에이전트 서버가 EKS에 배포되고,
            백엔드는 클러스터 내부 Service 주소로 에이전트를 호출합니다.
          </p>
          <p style={{ marginTop: 6 }}>
            <b>외부 Agent 연동</b>: 재조정 Agent 호출이 502로 실패해 연동
            장애처럼 보였지만, 404(사라진 위험)와 409(대기열을 떠난 작업)는
            데이터 상태 문제였습니다. 404와 409는 "현재 처리할 수 없는 데이터
            상태"(409와 사유)로 응답하고, 실제 5xx만 연동 장애(502)로
            구분했습니다. 같은 대기열 필터를 그룹 생성과 재동기화 양쪽에 적용해,
            로그에서 장애와 데이터 상태를 구분할 수 있게 됐습니다. 재조정안
            생성까지 전체 흐름을 검증했습니다.
          </p>
        </div>

        <div style={{ marginTop: 20 }}>
          <Head
            idx="PROJECT 03"
            title="Filebeat, Metricbeat 연동과 Kibana 대시보드"
            sub="SK AX 제안서 AI 플랫폼 · 망분리 온프레미스"
            role="수집기 연동, 대시보드"
          />
        </div>
        <Env
          env="망분리 서버 5대. ELK(Elasticsearch, Kibana)는 이미 운영 중이었습니다."
          role="수집기 설치와 연동, 대시보드 구성. ELK 본체는 구축하지 않았습니다."
          scale="서버 5대, Kibana 대시보드 8개(패널 40개)"
        />
        <Judge
          items={[
            [
              "서버 로그와 메트릭 수집",
              "ELK는 있었지만 서버 로그와 메트릭이 수집되지 않았습니다. 서버 5대에 Filebeat(로그)와 Metricbeat(호스트, 컨테이너 메트릭)를 설치하고 연동했습니다.",
            ],
            [
              "사내 인증서 체계 유지",
              "사내 인증서 체계를 바꾸면 다른 서버 인증서에 영향이 갈 수 있어 그대로 두고, 포트 포워딩만 허용한 터널로 전송했습니다.",
            ],
            [
              "대시보드 용도 분리",
              "대시보드 8개를 운영 감시용 4개와 사용 현황 보고용 4개로 나눴습니다.",
            ],
            [
              "매일 오전 점검",
              "메모리, 프로세스, 디스크, 네트워크를 매일 오전에 확인하는 점검 절차를 만들었습니다.",
            ],
          ]}
        />
        <div className="lg-lesson">
          <b>배운 점</b>3주간 멈춘 백업은 대시보드가 아니라 저장소를 직접 열어
          보고 발견했습니다. 백업 성공 기록도 같은 수집 경로로 보내 기록이
          끊기면 알 수 있게 하는 것을 다음 과제로 정했습니다.
        </div>

        <Foot n={5} />
      </section>

      {/* ───────────── 6쪽: 백업 · KISA ───────────── */}
      <section className="lg-page">
        <div>
          <Head
            idx="PROJECT 04"
            title="백업 재설계와 KISA 보안 점검"
            sub="SK AX 제안서 AI 플랫폼 · 망분리 온프레미스"
            role="보안, 백업, 운영"
          />
        </div>
        <Env
          env="망분리 온프레미스 서버 5대와 NAS. 인터넷 없음, 추가 예산 없음"
          role="KISA 기준 점검, 백업 재설계, 복구 검증, 장애 대응"
          scale="점검 108개 항목, 서버 5대, 서버별 복구 시점 17개"
        />
        <Judge
          items={[
            [
              "KISA 점검 항목 개선과 소명",
              "Docker가 게시한 포트는 호스트 방화벽 규칙을 거치지 않아, 컨테이너 전용 체인에 허용 IP 규칙을 추가했습니다. 108개 중 96개를 개선했고, 바로 고치면 서비스에 영향이 있는 12개는 소명한 뒤 전사 배포했습니다.",
            ],
            [
              "백업 방식: push, DB 덤프, 4시간 주기",
              "서버가 NAS에 쓰기만 하는 push 방식으로 NAS가 침해돼도 서버에 영향이 없게 했습니다. DB는 일관성이 깨진 사본을 피하려고 덤프로만 백업하고, 반나절 손실을 허용 범위로 보고 주기를 4시간으로 정했습니다. 파일 복원과 OS 전체 복구를 검증했습니다.",
            ],
          ]}
        />
        <div style={{ marginTop: 8 }}>
          <Case
            title="3주간 알림 없이 중단된 백업"
            steps={[
              ["현상", "NAS에 최신 백업이 없었는데, 실패 알림이 없었습니다."],
              [
                "확인",
                "시스템 저널에 비밀번호 만료 메시지만 있었고, 예약 작업이 시작되지 못하고 있었습니다. NAS 업데이트 후 암호화 폴더가 연결되지 않아 전송도 실패했습니다. 두 문제를 고친 뒤 백업을 직접 열어 보다가 DB 덤프가 1.8GB(정상 약 25GB)인 것을 추가로 발견했습니다.",
              ],
              [
                "근거",
                "약 70분 걸리는 덤프가 끝나기 전에 스냅샷이 복사를 시작하는 시각 충돌이었습니다.",
              ],
              [
                "선택",
                "비밀번호 만료일을 관리 대상에 넣고, 덤프가 끝난 뒤 스냅샷이 실행되도록 시각을 조정했습니다. 작업이 시작되지 않으면 실패 알림도 오지 않기 때문에, 성공 기록이 끊기면 알리는 자동화를 다음 과제로 정했습니다.",
              ],
              [
                "결과",
                "서버 5대의 전송을 재개하고 정상 크기의 덤프를 확인했습니다. 장애 기간에 빠진 백업은 복구할 수 없어 장애 이력에 기록했습니다.",
              ],
            ]}
          />
        </div>

        <Foot n={6} />
      </section>

      {/* ───────────── 7쪽: 시행착오 · 도구 ───────────── */}
      <section className="lg-page">
        <div className="lg-sec-title" style={{ marginBottom: 6 }}>
          <span>LEARNING</span>
          <h2>처음 맡은 영역에서의 시행착오</h2>
        </div>
        <div className="lg-grid2">
          <div className="lg-box">
            <h3>설정 적용 기준</h3>
            <p>
              처음 맡은 서버 영역이라 AI가 제안한 설정을 충분히 이해하지 못한 채
              적용했고, 구조를 묻는 질문에 제대로 답하지 못했습니다. 이후에는
              설정마다 필요한 이유를 설명할 수 있을 때만 적용하고, 명령어로
              확인한 값과 전달받은 값을 구분해 기록합니다.
            </p>
          </div>
          <div className="lg-box">
            <h3>AI 답변 검증</h3>
            <p>
              로그인 장애 때 AI는 인증 서버 ID 설정을 원인으로 지목했지만, 같은
              설정으로 로그인에 성공한 백엔드 로그를 찾아 원인이 아님을
              확인했습니다. 이후 원인이 서버 시계 문제라는 것을 찾았습니다.
            </p>
          </div>
          <div className="lg-box">
            <h3>첫 백업 설계 변경</h3>
            <p>
              처음에는 NAS에서 백업 세대를 관리하려 했지만, rsnapshot은 첫
              단계를 1세대로 두고 다음 단계를 이어 붙일 수 없어 세대 관리를
              서버로 옮겼습니다. 제외 경로 앞에 /를 빼면 모든 하위 tmp 폴더가
              제외된다는 것도 직접 확인했습니다.
            </p>
          </div>
          <div className="lg-box">
            <h3>권한 변경 후 서비스 확인</h3>
            <p>
              보안 조치로 설정 폴더 권한을 좁힌 뒤, 그 폴더를 쓰던 비root 시간
              동기화 서비스가 오류 없이 멈춰 로그인 장애로 이어졌습니다. 권한은
              되돌리지 않고 해당 서비스 계정에만 필요한 권한을 추가했습니다.
              이후 권한을 줄일 때는 영향을 받는 서비스를 서비스 계정으로 먼저
              확인합니다.
            </p>
          </div>
        </div>

        <section className="lg-sec">
          <div className="lg-sec-title" style={{ marginBottom: 6 }}>
            <span>TOOLS</span>
            <h2>사용 도구와 직접 다룬 범위</h2>
          </div>
          <table className="lg-tools">
            <thead>
              <tr>
                <th>도구</th>
                <th>용도</th>
                <th>직접 한 작업</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Docker</td>
                <td>
                  LLM 코드 실행을 내부망, 비루트, 읽기 전용, 자원 한도
                  컨테이너로 격리
                </td>
                <td>이미지, 실행 서버, 컨테이너 설정 작성과 서버 반영</td>
              </tr>
              <tr>
                <td>Landlock</td>
                <td>
                  같은 계정으로 도는 실행 간 세션 파일, 신호, TCP 접속 차단
                </td>
                <td>
                  시스템 콜을 직접 호출하는 모듈 작성, 커널 지원 버전별 동작
                  시험 (로컬 검증 단계)
                </td>
              </tr>
              <tr>
                <td>Linux 프로세스, 자원</td>
                <td>
                  실행별 메모리 상한, 다른 실행의 프로세스 정보 노출 차단, 하위
                  프로세스 정리
                </td>
                <td>rlimit, prctl, OOM 우선순위, 프로세스 그룹 처리 구현</td>
              </tr>
              <tr>
                <td>Kubernetes (EKS)</td>
                <td>AI 에이전트 서버 배포, 상태 확인, 자원 설정</td>
                <td>
                  주어진 클러스터에서 Deployment, 프로브, requests/limits,
                  Secret 설정. 클러스터 구성은 하지 않음
                </td>
              </tr>
              <tr>
                <td>GitHub Actions</td>
                <td>
                  머지 시 빌드, 푸시, 배포. 배포 실패를 워크플로 실패로 처리
                </td>
                <td>워크플로 작성</td>
              </tr>
              <tr>
                <td>Filebeat, Metricbeat, Kibana</td>
                <td>서버 5대의 로그와 메트릭을 한 화면에서 확인</td>
                <td>
                  수집기 설치와 연동, 대시보드 8개 구성. ELK 본체 구축은 하지
                  않음
                </td>
              </tr>
              <tr>
                <td>rsnapshot, rsync, ReaR, pg_dump</td>
                <td>NAS 장애가 서버로 번지지 않는 백업과 OS 복구</td>
                <td>구조 설계, 서버 5대 적용, 파일 복원과 OS 전체 복구 시험</td>
              </tr>
              <tr>
                <td>iptables</td>
                <td>Docker 게시 포트에 허용 IP 적용 (KISA 점검)</td>
                <td>컨테이너 전용 체인 규칙 적용</td>
              </tr>
              <tr>
                <td>Python, MCP, Spring Boot</td>
                <td>엑셀 Agent와 실행 서버, 외부 Agent 연동 백엔드</td>
                <td>구현</td>
              </tr>
            </tbody>
          </table>
        </section>

        <Foot n={7} />
      </section>
    </div>
  );
}
