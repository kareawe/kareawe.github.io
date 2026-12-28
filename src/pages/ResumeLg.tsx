import { Fragment } from "react";
import "./PortfolioLg.css";
import "./ResumeLg.css";

/* LG AI연구원 EXAONE Lab · AI Sandbox Infrastructure Engineer for LLM 지원용 이력서 (A4 2쪽).
 * 기존 /resume(Resume) 는 그대로 두고 따로 만든 사본. 수치는 포트폴리오(/portfolio-lg)와 같은 근거만 쓴다. */

const TOTAL = 2;

const profile = {
  nameKo: "김민재",
  nameHanja: "金玟載",
  nameEn: "Kim Minjae",
  phone: "010-2710-1829",
  email: "kimminjae1573@naver.com",
  github: "github.com/kareawe",
  portfolio: "kareawe.github.io",
};

const summary =
  "LLM Agent가 만든 코드를 실행하는 샌드박스를 설계 · 구현하고, 악성 코드 공격 시험으로 실행끼리 나뉘지 않는 문제를 찾아 실행마다 Landlock 규칙을 거는 방식으로 보완했습니다. 망분리 서버 5대에서 수집기 연동 · 백업 · 보안 점검을 맡았고, 이미 구성된 EKS에 AI 에이전트 서버를 배포했습니다. 설정 목록이 아니라 직접 시험한 결과로 격리와 안정성을 확인합니다.";

const skills: [string, string][] = [
  [
    "컨테이너 · 격리",
    "Docker, Linux 자원 제한(rlimit · 프로세스 그룹 · OOM 우선순위), Landlock",
  ],
  ["배포 · 오케스트레이션", "Kubernetes(EKS) 워크로드 배포, GitHub Actions"],
  ["관측", "Filebeat, Metricbeat, Kibana"],
  [
    "운영 · 보안",
    "iptables, rsnapshot · rsync · ReaR · pg_dump, KISA 기준 점검",
  ],
  [
    "Agent · 개발",
    "Python, MCP(FastMCP), LLM API, Java · Spring Boot, PostgreSQL, React · TypeScript",
  ],
];

const careerTasks: [string, string, string][] = [
  [
    "엑셀 Agent 개발",
    "LLM이 파이썬 코드를 짜고 샌드박스에서 실행해 결과를 점검 · 수정하는 Agent 루프를 MCP 도구로 구현. 프로토타입부터 배포까지 담당",
    "",
  ],
  [
    "코드 실행 샌드박스 설계 · 구현",
    "별도 컨테이너 · internal 망 · 비루트 · 읽기 전용 루트 · capability 전부 제거, 실행별 메모리 상한과 시간 제한, 동시 실행 슬롯과 대기 상한, 프로세스 그룹 정리",
    "포트폴리오 2쪽",
  ],
  [
    "공격 시험과 실행 단위 격리",
    "악성 코드 21종 시험으로 실행끼리 나뉘지 않는 문제 3가지(다른 세션 파일 읽기 · 인증 토큰 읽기 · 실행 서버 종료)를 찾고, 실행마다 Landlock 규칙을 걸어 같은 시험에서 막힌 것을 확인. 실행 시작 지연 p50은 적용 전후 모두 약 117ms(로컬 · 커널 6.18 · 1회 측정)",
    "3쪽",
  ],
  [
    "실행 장애 대응",
    "운영 배포 후 코드 실행이 전부 실패한 장애를 경로 · NFS 그룹 권한 · umask 3개 원인으로 분리해 각각 수정하고 회귀 테스트 추가, 권한 오류 0건 확인",
    "4쪽",
  ],
  [
    "LLM 호출 재시도 재설계",
    "시간 초과를 반복 재시도해 8~10분 뒤 실패하던 구조를 접속 실패 · 429 · 5xx만 재시도하도록 바꾸고 부분 결과 전달을 추가. PDF 4개 · 엑셀 3개 작업이 576초에 정상 완료",
    "4쪽",
  ],
  [
    "수집기 연동 · 대시보드",
    "망분리 서버 5대에 Filebeat · Metricbeat 연동, Kibana 대시보드 8개 구성 (ELK 본체는 기존 구성)",
    "5쪽",
  ],
  [
    "보안 점검 · 백업",
    "KISA 기준 108개 중 96개 개선 · 12개 소명, 백업 재설계(rsnapshot · pg_dump · ReaR)와 파일 · OS 전체 복구 검증",
    "6쪽",
  ],
];

const projects = [
  {
    period: "2026.04 – 2026.06",
    title: "반도체 공정 지연 위험 재조정 시스템",
    role: "SKALA 3기 · SK AX 기업 연계 · 기여도 80%",
    sub: "AI 에이전트를 FastAPI 서버로 만들고, GitHub Actions → 이미 구성된 EKS 클러스터 배포 파이프라인(프로브 · requests/limits · Secret) 구성. 외부 재조정 Agent 연동에서 404 · 409와 5xx를 나눠 장애와 데이터 상태를 구분 (포트폴리오 5–6쪽)",
  },
  {
    period: "2025.07 – 2025.08",
    title: "카카오 엔터프라이즈 (FLOW)",
    role: "가천카카오엔터프라이즈 SW아카데미",
    sub: "Weaviate 벡터DB 기반 RAG 검색 시스템의 관리자 화면과 검색 UX 구현",
  },
  {
    period: "2025.03 – 2025.06",
    title: "HomeProtector (전세사기 위험 예측)",
    sub: "XGBoost · SHAP 위험 예측 + Gemini LLM 근거 생성, OCR 문서 분석 파이프라인 구현",
  },
];

const trainings = [
  { period: "2026.01 – 2026.06", course: "SKALA AI 3기", org: "SK AX" },
  {
    period: "2025.03 – 2025.08",
    course: "가천카카오엔터프라이즈 SW아카데미",
    org: "카카오 엔터프라이즈",
  },
  {
    period: "2024.04 – 2024.09",
    course: "우체국 예금 서포터즈 14기",
    org: "우체국 예금",
  },
];

function Foot({ n }: { n: number }) {
  return (
    <div className="lg-foot">
      <span>
        김민재 · 이력서 · AI Sandbox Infrastructure Engineer for LLM 지원
      </span>
      <span>
        {n} / {TOTAL}
      </span>
    </div>
  );
}

function Sec({
  title,
  en,
  children,
}: {
  title: string;
  en: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rs-sec">
      <h2>
        {title}
        <span>{en}</span>
      </h2>
      {children}
    </section>
  );
}

export default function ResumeLg() {
  return (
    <div className="lg-pf">
      {/* ───────────── 1쪽 ───────────── */}
      <section className="lg-page">
        <header className="rs-head">
          <div>
            <h1>
              {profile.nameKo}
              <small>
                {profile.nameHanja} · {profile.nameEn}
              </small>
            </h1>
            <p className="pos">
              지원 직무 · AI Sandbox Infrastructure Engineer for LLM
            </p>
          </div>
          <div className="rs-contact">
            <b>연락처</b>
            <span>{profile.phone}</span>
            <b>이메일</b>
            <span>{profile.email}</span>
            <b>GitHub</b>
            <span>{profile.github}</span>
            <b>Portfolio</b>
            <span>{profile.portfolio}</span>
          </div>
        </header>

        <Sec title="핵심 요약" en="SUMMARY">
          <p className="rs-summary">{summary}</p>
        </Sec>

        <Sec title="기술" en="SKILLS">
          <div className="rs-skills">
            {skills.map(([k, v]) => (
              <Fragment key={k}>
                <b>{k}</b>
                <span>{v}</span>
              </Fragment>
            ))}
          </div>
        </Sec>

        <Sec title="경력사항" en="CAREER">
          <div className="rs-entry">
            <span className="rs-period">2026.07.15 – 재직 중</span>
            <div>
              <strong>애커튼테크놀로지서비스</strong>
              <span className="role">AI 혁신 TF팀</span>
              <p className="note">SK AX 제안서 AI 플랫폼 개발</p>
              <ul>
                {careerTasks.map(([t, d, ref]) => (
                  <li key={t}>
                    <b>{t}</b> — {d}
                    {ref && <em> · {ref}</em>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Sec>

        <Foot n={1} />
      </section>

      {/* ───────────── 2쪽 ───────────── */}
      <section className="lg-page">
        <Sec title="프로젝트" en="PROJECTS">
          {projects.map((p) => (
            <div className="rs-entry" key={p.title}>
              <span className="rs-period">{p.period}</span>
              <div>
                <strong>{p.title}</strong>
                {p.role && <span className="role">{p.role}</span>}
                <p className="sub">{p.sub}</p>
              </div>
            </div>
          ))}
        </Sec>

        <Sec title="학력사항" en="EDUCATION">
          <div className="rs-entry">
            <span className="rs-period">2020.03 – 2026.08</span>
            <div>
              <strong>가천대학교</strong>
              <p className="sub">금융수학과 · 졸업</p>
            </div>
          </div>
        </Sec>

        <Sec title="연수" en="TRAINING">
          <table className="rs-table">
            <thead>
              <tr>
                <th style={{ width: 112 }}>기간</th>
                <th>과정</th>
                <th>기관</th>
              </tr>
            </thead>
            <tbody>
              {trainings.map((t) => (
                <tr key={t.course}>
                  <td>{t.period}</td>
                  <td>{t.course}</td>
                  <td>{t.org}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Sec>

        <Sec title="어학능력" en="LANGUAGE">
          <table className="rs-table">
            <thead>
              <tr>
                <th style={{ width: 112 }}>외국어</th>
                <th>시험명</th>
                <th>점수</th>
                <th>발행처</th>
                <th>취득일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>영어</td>
                <td>OPIc</td>
                <td>IM2</td>
                <td>ACTFL</td>
                <td>2025.12.20</td>
              </tr>
            </tbody>
          </table>
        </Sec>

        <Sec title="병역" en="MILITARY">
          <div className="rs-entry">
            <span className="rs-period">2021.03 – 2022.09</span>
            <div>
              <p className="sub" style={{ marginTop: 0 }}>
                병장 · 만기 전역
              </p>
            </div>
          </div>
        </Sec>

        <Foot n={2} />
      </section>
    </div>
  );
}
