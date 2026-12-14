import skaxDashboard from '../pages/skax-dashboard.png'

export type Trouble = {
  title: string
  problem: string
  cause?: string
  solution?: string
  /** 여러 작업을 나열할 때 (solution 대신 사용) */
  actions?: string[]
  code?: string
  result: string
  /** 배운 점 · 한계 (선택) */
  lesson?: string
  /** result 값이 실측 전 placeholder면 true */
  todo?: boolean
}

export type Project = {
  id: string
  title: string
  subtitle: string
  /** 카드 상단 뱃지 (현업 / 기업 연계 / 팀 프로젝트) */
  badge: string
  /** 현업 프로젝트 강조 */
  featured?: boolean
  role: string
  summary: string
  /** 한눈에 보는 핵심 성과 (3~4개) */
  highlights: string[]
  ai?: string
  period: string
  contribution: string // 기여도 %
  contributionRole: string
  stack: string[]
  image?: string
  imageCaption?: string
  /** 사내 보안으로 화면 대신 구조도를 보여줄 때 */
  diagram?: 'proposal-ai' | 'excel-agent'
  /** 트러블슈팅 섹션 이름 (기본: 트러블슈팅) */
  troubleLabel?: [string, string]
  troubles: Trouble[]
  link?: string
}

export const projects: Project[] = [
  {
    id: 'excel-agent',
    title: 'Agent 하네스와 격리 샌드박스',
    subtitle: '사내 AI 플랫폼 · 엑셀 에이전트 (SK AX AI 사업 수행)',
    badge: '현업 · 개발 서버 · 일본 PoC 배포',
    featured: true,
    role: '설계 · 구현 · 배포 · 운영',
    summary:
      '채팅에 파일을 올리고 말로 요청하면, LLM이 코드를 짜서 엑셀을 만들고 고치는 Agent입니다. LLM이 쓴 코드를 운영 서버에서 안전하게 돌리는 샌드박스, Agent가 지켜야 할 한도와 점검 규칙, 비용 관측, 끊김 대응까지 Agent를 서비스에 붙이는 데 필요한 기반을 직접 만들고 운영했습니다.',
    highlights: [
      'Agent 하네스 직접 설계 (루프 · 가드 · 결과 점검)',
      'LLM 코드 실행을 망·권한·자원 단위로 격리',
      '사내 약 30명 · 500여 건 처리',
      '같은 요청 1건 A/B 실측 입력 토큰 52% 절감',
      '운영 장애 원인 3가지 규명 · 수정',
    ],
    ai: 'MCP 도구로 노출된 Agent 루프(도구 호출 → 샌드박스 코드 실행 → 결과 점검 → 수정) · 다국어(ko/ja/en) · 사내 챗봇과 일본 고객사 PoC에 배포',
    period: '2026.09 – 진행 중',
    contribution: '100',
    contributionRole: '프로토타입부터 배포까지 담당',
    stack: ['Python', 'MCP', 'Azure OpenAI', 'Docker', 'Linux', 'openpyxl'],
    diagram: 'excel-agent',
    troubles: [
      {
        title: 'Agent 하네스 직접 설계 — 루프 · 가드 · 세션 · 컨텍스트',
        problem:
          '엑셀 작업은 코드 실행 → 결과 파일 확인 → 수정이 여러 번 반복됨. 언제 멈출지, 결과를 무엇으로 검사할지, 지난 대화를 얼마나 넘길지를 하네스가 정해야 했음.',
        actions: [
          '한 턴 루프를 직접 작성: 매 반복 가드(시간 · 토큰 · 도구 호출 · 고치기 횟수), 2분 남으면 마무리 안내, 한도를 넘으면 도구를 막고(tool_choice=none) 답변 강제, 종료 사유 6종 기록',
          '도구 설계: 기능 70여 개를 각각 도구로 노출하지 않고, 모델에는 도구 7종(읽기 4 · 추출/점검 2 · 코드 실행 1)만 줌. 양식 채우기 · 정리 · 가리기 · 차트 · 비교 등은 샌드박스 도우미 라이브러리(함수 70개)로 두고 모델이 코드 안에서 조합 — 매 호출에 붙는 도구 설명을 줄이고 도구를 잘못 고를 여지를 줄이기 위함',
          '코드 실행 결과에 하네스가 자동 보정 4단계와 경고 8종을 붙여 모델이 스스로 고치게 함',
          '세션: 대화별 작업 폴더(inputs · outputs), 대화 언어 · 양식 질문 상태를 세션에 저장. 컨텍스트: 지난 턴 도구 결과 · 코드는 앞뒤만 남김',
          'LLM 호출을 인터페이스(LLMClient)로 감싸 실제 모델(Responses API)과 테스트용 가짜 모델을 교체 — 단위 테스트는 LLM 비용 없이 실행',
        ],
        result: '같은 하네스로 사내 챗봇과 일본 고객사 PoC에서 동작. Chat Completions → Responses API 전환은 LLM 클라이언트 안에서 처리',
      },
      {
        title: 'LLM이 짠 코드를 운영 서버에서 안전하게 실행하기',
        problem:
          'Agent가 만든 파이썬 코드를 운영 서버(물리 서버)에서 돌려야 했음. AI가 짠 코드가 제대로 된 코드인지 미리 알 수 없고, 사용자가 서버를 망가뜨릴 목적으로 프롬프트를 쓸 수도 있음. 실제로 한 요청에 문서 10개를 넣거나 긴 프롬프트로 제한을 우회하려는 사용이 들어옴. 그래서 AI는 코드만 만들고, 실행은 떼어 낸 샌드박스에서만 해서 어떤 코드가 와도 운영 서버와 DB에 영향이 없게 하는 것을 목표로 함.',
        cause:
          '여러 사용자가 컨테이너 하나를 같이 쓰는 구조라, 같은 계정의 실행끼리 /proc/<pid>/cwd 로 남의 세션 폴더를 알아낼 수 있었고, 큰 할당 하나가 컨테이너 OOM으로 다른 사람 실행까지 같이 죽일 수 있었음.',
        actions: [
          '망: 인터넷·DB·Redis와 끊긴 internal 네트워크에 두고, MCP 서버만 토큰 인증으로 호출',
          '권한: 비루트 · 읽기 전용 루트 · cap_drop ALL · no-new-privileges, 세션 폴더만 마운트하고 SANDBOX_ROOT 밖 경로는 거절',
          '비밀: 샌드박스에는 모델 · DB 키를 두지 않음. 환경변수는 샌드박스 자체 토큰과 한도 값뿐, 마운트는 엑셀 세션 폴더 하나',
          '실행 간 격리: 실행마다 PR_SET_DUMPABLE=0 으로 다른 실행의 /proc 정보를 읽지 못하게 함 (대조군으로 노출이 실제로 잡히는지까지 검증)',
          '자원: 실행별 RLIMIT_AS 상한, oom_score_adj=1000 으로 커널이 서버 대신 가장 큰 실행만 죽이게 함, tini + 프로세스 그룹 SIGKILL 로 좀비·손자 프로세스 정리',
          '혼잡: 동시 실행 슬롯을 두고, 일정 시간 안에 자리가 없으면 503으로 바로 안내 (무한 대기 방지)',
          '공격 시험: 운영과 같은 제한으로 띄운 샌드박스에 악성 코드를 직접 넣어 확인 — 인터넷 · DNS · 다른 망의 DB · 호스트 접속, 읽기 전용 영역 쓰기, root 권한 얻기 · namespace 만들기, 메모리 한도 해제, /tmp 채우기, 무한 루프, 백그라운드 프로세스 남기기, 다른 실행의 /proc 엿보기, fork 폭탄',
        ],
        result:
          '공격 시험 18종 차단 확인(접속은 Network unreachable, 쓰기는 Read-only, 3GB 할당은 그 실행만 MemoryError, fork 폭탄은 507개에서 멈추고 바로 다음 실행 정상), 30만 행 집계 성공. 가상 사용자 부하 측정에서 동시 30명 성공률 71% → 93%, 10명 실행 대기 p50 6.3초 → 3.8초(동시 실행 2 → 4, CPU 1 → 2). 이 결과로 전사 사용 기준 동시 실행 8 · 메모리 6GB · CPU 4로 확대',
      },
      {
        title: '프롬프트로 막을 수 없는 것은 코드로 강제',
        problem:
          '지시문에 "양식을 먼저 물어봐라", "일본어로 써라", "합계 행을 지워라 말라"를 적어도 모델이 자주 어김. 일본어 화면 결과물에 한국어가 섞이고, 양식 글자가 사라진 파일이 나감.',
        cause: '프롬프트 지시는 권고일 뿐 실행을 막지 못함. 프로토타입 평가에서도 지시문만 둔 기능은 무시되고, 전용 도구로 만든 기능만 지켜짐.',
        actions: [
          '결정적 출력 검증: 턴 끝에 결과 파일과 답변의 한국어를 검사해 바꾸는 japanese_gate, 고치기 전 초안이 결과로 나가지 않게 삭제',
          '하네스 점검: 양식 손상 · 순환 참조 · 숫자가 ######로 보이는 열을 코드로 찾아 경고 → 모델이 고치게 하고, 고치기는 최대 2번 (넘으면 남은 경고를 알리고 종료)',
          '기능 스위치: EXCEL_AGENT_ENABLED 기본 꺼짐. 운영과 개발이 같은 이미지라 깜빡해도 운영에 열리지 않게 함',
        ],
        result: '한국어 · 일본어 18개 시나리오를 실제 모델로 돌려 양식 질문 판단이 모두 기대대로인 것을 확인한 뒤 일본 고객사 PoC 배포',
      },
      {
        title: '한 대화에서 770만 토큰 — 비용을 보이게 하고 줄이기',
        problem:
          '일본 PoC에서 같은 파일을 6번 이어 고친 대화가 실제 입력 약 770만 토큰을 썼는데, 화면에는 마지막 작업 68만만 보였음. 같은 이름 파일 카드도 6장 생김.',
        cause: '새 작업을 시작할 때 지난 작업의 도구 결과·코드 인자를 통째로 다시 보냄. 토큰 표시는 마지막 호출 기준.',
        actions: [
          '지난 턴의 도구 결과·코드 인자는 앞뒤만 남기고 줄임. 도구 호출과 결과의 짝, 사용자 글, 이번 턴 기록은 유지하고 trace 에 history_trimmed 기록',
          '답변마다 이번 답변 전체의 토큰 합계를 표시해 쓰는 팀이 비용을 직접 보게 함',
          '도구 호출 수 · 토큰 · 시간 · 고치기 횟수 한도를 코드 상수에서 어드민 런타임 설정으로 옮김',
        ],
        result: '같은 요청 1건 A/B 실측 입력 260,135 → 125,923 토큰(-52%), 도구 호출 수와 결과 파일은 동일',
      },
      {
        title: 'trace로 찾은 반복 호출 원인 — 모델이 결과를 스스로 검수하며 다시 부름',
        problem:
          '한 답변 안에서 대화 모델이 엑셀 Agent를 여러 번 부르는 일이 잦았음. 한 대화는 첫 결과 뒤 13분 동안 사용자 입력 없이 5번 더 불렀고, 호출마다 입력 40만~320만 토큰을 씀.',
        cause:
          '엑셀 Agent가 결과에 붙이는 점검 요약(없는 참조 · ID 중복 등)을 대화 모델이 읽고, 사용자에게 묻지 않고 바로 다시 고치러 감.',
        actions: [
          '일본 PoC 이틀 치 trace 13개 세션에서 호출마다 지시문 · 종료 사유 · 도구 수 · 토큰을 한 줄로 뽑는 추출 스크립트 작성',
          '직전 결과와 다음 호출 사이 간격(1~2분 이내 / 수 분 이상)과 지시문 내용으로 사용자의 새 요청과 모델 재호출을 구분',
          '반복 원인을 모델 자체 검수 · 연결 오류 재시도 · 작업 없이 종료 · 사용자 새 요청 · 한도 초과로 분류',
        ],
        result:
          '완료된 호출 27회 중 8회가 모델의 자체 검수 재호출이었고 입력 토큰의 34%(약 944만)를 차지. 연결 오류 재시도는 앞서 넣은 응답 끊김 대응 이후 재발 없음. 개선 방향: 결함은 사용자에게 알리고 고칠지 묻게 하고, 한 답변당 호출 상한을 둠',
      },
      {
        title: '오래 걸리는 작업이 9분 동안 헛돌다 실패',
        problem: 'RFP 원본 23개를 다시 읽는 큰 작업이 4번 연속 실패. 매번 8~10분 뒤 파일 없이 오류로 끝남.',
        cause:
          'AI 응답 1회가 180초 제한을 넘자 SDK 자동 재시도가 같은 요청을 3번 보내 9분을 소모. 같은 날 DNS 일시 장애로 접속 실패도 겹침.',
        actions: [
          'SDK 자동 재시도를 끄고 접속 실패 · 429 · 5xx 만 3/10/20초 간격으로 재시도, 시간 초과는 재시도하지 않음',
          '호출 1회의 대기 시간을 남은 작업 시간에 맞춰(120~600초) 턴 전체가 백엔드 대기 시간 안에 끝나게 정렬',
          '중간에 실패해도 이번 턴에 저장된 파일이 있으면 그 파일과 "끝까지 못 했다"는 안내로 종료 (stop_reason: llm_error)',
          '함수 도구와 추론을 같이 쓰기 위해 Responses API로 전환',
        ],
        result:
          'PDF 4개(스캔 2개)+엑셀 3개 → 9시트 원장 작업이 576초 · 도구 20회로 정상 완료. 끊김 대응 경로는 실측에서 발생하지 않아 단위 테스트로 검증',
      },
      {
        title: '운영 배포 후 코드 실행이 전부 실패 — 원인 3개가 겹친 장애',
        problem: '운영 서버에서 엑셀 작업이 코드 실행 단계에서 모두 실패. 샌드박스는 "SANDBOX_ROOT 밖 경로"라며 거절. 개발 서버에서는 첨부 파일 하나로 7분 넘게 돌며 토큰 90만 개를 쓴 뒤 "접근 권한 오류"로 끝남.',
        cause:
          '① MCP가 세션 폴더를 상대 경로로 넘겨 샌드박스 작업 폴더 기준으로 다른 곳을 가리킴 ② NAS(NFS) 상위 폴더 그룹 권한 때문에 샌드박스 계정이 지나가지 못하고 Stale file handle 반환 ③ MCP 의 umask 0027 로 올린 원본이 root 전용으로 저장돼 샌드박스가 읽지 못함',
        actions: [
          '기능 스위치로 운영 엑셀을 먼저 꺼서 영향 차단',
          'docker exec 로 샌드박스 계정 권한을 그대로 재현해 원인을 하나씩 분리',
          '경로 절대화 · 컨테이너 보조 그룹 추가 · 입력 파일 권한 수정을 각각 PR로 반영하고 회귀 테스트 추가',
        ],
        result: '개발 서버·일본 PoC 에서 엑셀·PDF·PPT 입력 4개 시나리오 결과 생성과 PermissionError 0건 확인',
        lesson: '권한 문제는 "되는 계정"이 아니라 "실제로 실행하는 계정"으로 재현해야 원인이 보입니다.',
      },
      {
        title: '결과 파일로 채점하고, 도구 경로는 trace로 따로 보는 시나리오 평가',
        problem: 'LLM Agent는 단위 테스트가 통과해도 실제 대화에서 틀린 파일을 만들 수 있음.',
        actions: [
          '실제 LLM으로 여러 턴 대화를 돌리고, 결과 엑셀의 행 수 · 숫자 · 서식을 정답과 비교하는 평가 하네스 작성 (17개 시나리오: 4턴 이어 수정, 중복·형식 정리, 사진 OCR, 스캔 PDF 등)',
          '단위 테스트는 가짜 LLM으로 무료로 돌리고, 실제 모델 평가는 지시문·도우미를 바꾼 뒤와 배포 전에만 실행해 비용 관리',
          '도구 호출·종료 사유를 JSONL trace 로 남겨 어디서 막혔는지 추적',
        ],
        result:
          '사내 이식 시점 실제 LLM 평가 16개 중 15개 통과(실패 1건은 범위 밖 기능), 프로토타입 42개 시나리오 · 단위 테스트 350여 개를 배포 기준으로 사용',
      },
    ],
  },
  {
    id: 'skax-proposal-ai',
    title: 'SK AX 제안서 AI 플랫폼 — 보안 · 배포 · 운영',
    subtitle: '애커튼테크놀로지서비스 AI 혁신 TF팀 · SK AX AI 사업 수행',
    badge: '현업 · 운영 중',
    featured: true,
    role: '기능 개발 · 보안 · 백업 · 운영',
    summary:
      'RFP 입찰 제안서 작성을 돕는 사내 AI 플랫폼을 망분리된 온프레미스 환경(Linux 서버 5대 · NAS)에서 운영했습니다. AI agent 개발로 입사했지만 맡을 사람이 없던 서버 관리와 백업 구축을 자원해 맡아, KISA 기준 보안 점검 · 전사 배포 · 백업/복구 재설계 · 로그 수집 · 장애 대응까지 했습니다.',
    highlights: ['전사 시스템 운영 중', 'KISA 점검 108개 중 96개 개선', '서버마다 복구 시점 17개 · 파일 · DB · OS 3중 백업', 'OS 전체 복구까지 검증', 'Kibana 대시보드 8개 · 서버 5대 수집기 연동'],
    ai: '경쟁사 정보 · 법률 데이터 · 사내 RFP 이력을 MCP로 연결한 제안서 작성 AI',
    period: '2026.07 – 진행 중',
    contribution: '70',
    contributionRole: '기능 개발 · 보안 점검 · 백업 · 배포 · 운영',
    stack: ['MCP', 'FastAPI', 'Redis', 'Docker', 'Linux (iptables)', 'rsnapshot · rsync', 'ReaR · pg_dump', 'Filebeat · Metricbeat · Kibana'],
    diagram: 'proposal-ai',
    troubleLabel: ['주요 수행 내용', 'Work'],
    troubles: [
      {
        title: '제안서 AI 기능 개발',
        problem:
          '제안서 작성에 필요한 경쟁사 정보, 법률 데이터, 과거 RFP 이력이 각각 흩어져 있어 작성자가 일일이 찾아봐야 했음.',
        actions: [
          '경쟁사 정보 · 법률 데이터 · 사내 RFP 히스토리를 MCP로 연결하는 구조 설계',
          'PPT 내용 일관성 검토, 문맥 흐름 검토, 발표 스크립트 생성 기능 구현',
          '입찰 스케줄링 · Winning Storyline 등 제안 프로세스 기능을 Redis(TTL) 저장으로 이식',
          '적합 판정처럼 틀리면 탈락으로 이어지는 판단은 AI가 내리지 않고 근거만 보여 주도록 설계',
        ],
        result: '전사 시스템으로 운영 중 · 라이선스 형태로 판매, 외부 기업 도입 진행 중',
      },
      {
        title: 'KISA 기준 서버 보안 점검과 감사 대응',
        problem: '데이터센터 온프레미스 서버의 Docker 환경을 전사 배포 전에 KISA 기준으로 검증해야 했음.',
        actions: [
          'Docker가 게시한 포트는 호스트 방화벽 규칙을 거치지 않아서, 컨테이너 전용 체인 DOCKER-USER에 허용 IP 규칙 적용',
          '인증키 파일 권한을 줄이고 소유자를 root로 정리, 업로드 용량은 RFP 원본 크기를 고려해 1GB 유지로 판단',
          '바로 고치면 서비스 운영에 지장이 있는 12개 항목은 담당자 의견을 담은 소명서로 보안감사팀에 제출',
        ],
        result: '108개 항목 중 96개 개선, 12개 소명 후 전사 배포 직접 수행',
      },
      {
        title: '제약 안에서 백업 구조를 다시 짜고, 되살릴 수 있는지 확인하기',
        problem:
          '서버 5대가 NAS를 NFS로 직접 마운트해 백업하는 구조라, NAS · 네트워크 장애가 곧 서버 장애로 번질 수 있었고 OS 백업은 없었음. 추가 예산 없이 남는 서버와 기존 NAS만으로, 인터넷 없는 망에서 OS까지 백업해야 했음.',
        cause:
          'NAS 제조사 베어메탈 백업은 NAS 펌웨어와 서버 커널 버전 조합이 지원되지 않고 인터넷 없는 망에서 활성화도 안 됨 — 운영 중인 DB 서버의 커널을 내리는 것은 위험에 비해 얻는 것이 없어 파일 백업과 OS 백업을 분리. rsnapshot은 첫 단계를 1세대로 두고 뒤 단계를 이어 붙일 수 없어, NAS에서 세대를 관리하려던 첫 설계를 버리고 세대 관리를 서버로 옮김.',
        actions: [
          'push 방식: 서버는 NAS 백업 폴더에 쓰기만 하므로 NAS가 침해돼도 서버로 번지지 않음 (pull이면 NAS가 모든 서버에 root로 접속해야 함)',
          'DB는 덤프로만: 실행 중인 데이터 파일을 복사하면 깨진 사본이 남을 수 있어 데이터 디렉터리는 제외, pg_dump 4시간마다',
          '주기 4시간: 업무를 오전 · 오후 단위로 보고, 장애 시 최대 반나절 손실을 허용 범위로 정함. rsnapshot 세대 4시간×6 · 일×7 · 주×4, ReaR OS 복구 이미지 매주',
          '권한 축소: 래퍼 스크립트와 sudo NOPASSWD를 없애고 root cron 하나로 모음, flock으로 중복 실행 방지',
          '복원 검증: rsync --fake-super 로 원본 소유권을 NAS 확장 속성에 저장하고 /etc/shadow · /etc/sudoers 복원으로 소유자 · 권한 확인, ReaR 이미지를 남는 서버에 복구해 OS 전체 복구 테스트(운영 서버는 건드리지 않음)',
          '제외 경로는 앞에 /를 붙여야 함을 확인 — 빼면 모든 하위 tmp 폴더가 제외됨',
        ],
        result: '서버 5대에 파일 · DB · OS 백업을 같은 구조로 적용(서버마다 복구 시점 17개), 파일 단위 복원과 OS 전체 복구 모두 검증',
      },
      {
        title: 'push 방식의 반대쪽 위험 — 서버가 감염된다면',
        problem:
          'push 방식은 NAS가 침해돼도 서버로 번지지 않지만, 반대로 서버가 랜섬웨어에 감염되면 서버가 가진 NAS 쓰기 권한이 그대로 공격 경로가 됨.',
        cause:
          '세대 관리는 서버에 있고 NAS는 미러(--delete)라서, 암호화된 파일이 다음 전송 때 NAS 미러를 덮어쓸 수 있음. 서버 root 권한을 가진 공격자는 서버의 세대와 NAS의 미러를 함께 지울 수 있음.',
        actions: [
          'NAS 쪽에서 서버가 지울 수 없는 변경 불가 스냅샷을 별도 주기로 생성 — NAS 볼륨이 Btrfs인 것을 확인해 적용 가능',
          '서버의 NAS 접속 키를 rsync 수신 전용으로 제한해 셸 접근 차단',
          '변경 불가 스냅샷 보존 기간을 감염을 늦게 발견하는 경우까지 고려해 설정',
        ],
        result: '개선 계획 단계 — 현재 구조가 막는 위험과 막지 못하는 위험을 구분해 정리',
      },
      {
        title: '알림 없이 3주간 멈춘 백업 — 돌고 있어도 되살릴 수 없던 덤프',
        problem: '점검 중 NAS에 최신 백업이 없는 것을 발견. 실패 알림도, 백업 로그의 오류도 없었음.',
        cause:
          '① root 비밀번호 만료 — 시스템 저널에 만료 인증 메시지만 남고 cron이 작업을 시작조차 못 해 백업 로그 자체가 없었음 ② NAS 업데이트 후 재부팅으로 암호화 공유폴더가 연결되지 않아 모든 서버의 전송 실패 ③ 두 원인을 고친 뒤 백업을 실제로 열어 보다 스냅샷 속 DB 덤프가 1.8GB(정상 약 25GB)인 것을 추가 발견 — 약 70분 걸리는 덤프가 끝나기 전에 스냅샷이 복사를 시작하는 시각 충돌',
        actions: [
          '비밀번호를 갱신하고 서버별 만료일을 관리 대상에 넣음, 암호화 폴더를 다시 연결하고 재부팅 후 자동 연결 여부는 PM 결정 사항으로 올림',
          '덤프는 업무 경계 시각에 시작하고, 스냅샷은 덤프가 끝난 뒤 돌도록 시각을 재배치',
          '작업이 시작조차 안 되면 실패 알림도 없으므로, 매일 "성공 기록이 들어왔는지" 확인하는 방식으로 점검 변경',
        ],
        result: '서버 5대 전송 재개, 스냅샷에 완성본 덤프 확인. 장애 기간에 빠진 백업과 잘린 덤프는 복구할 수 없었고 장애 이력에 그대로 기록',
        lesson: '백업은 돌고 있는지가 아니라 복원할 수 있는지까지 확인해야 합니다. 파일이 있어도 크기가 이상하면 백업이 아닙니다.',
      },
      {
        title: '수집기 연동과 매일 아침 점검',
        problem: 'ELK는 이미 운영 중이었지만 서버들의 로그와 메트릭이 들어오지 않아, 서버 상태를 한 화면에서 볼 수 없었음.',
        actions: [
          'DB · 서비스 · 스테이징 · NFS · 관제 서버 5대에 Filebeat(로그)와 Metricbeat(메트릭) 설치, Elasticsearch와 Kibana 본체는 기존 구성 활용',
          '사내 CA 인증서를 바꾸면 다른 서버 인증서가 깨질 위험이 있어 인증서는 그대로 두고, 관제 서버를 경유하는 SSH 터널로 우회. 터널 키는 포트 포워딩만 허용',
          '매일 오전 메모리 · 프로세스 · 디스크 · 네트워크 점검 루틴 시작',
        ],
        result: 'Kibana 대시보드 8개(패널 40개)를 운영 감시용 4개, 사용 현황 보고용 4개로 구성',
        lesson: '3주간 멈춘 백업은 대시보드가 아니라 NAS를 직접 열어 보다가 찾았습니다. 다음 과제로 백업 성공 기록도 이 수집 경로로 보내, 기록이 끊기면 알림이 오게 만들 계획입니다.',
      },
      {
        title: '원인이 겹친 로그인 장애 — 보안 조치가 멈춘 시간 동기화',
        problem: '인증 코드 변경을 배포한 뒤 개발 · 운영 서버에서 로그인이 간헐적으로, 또는 무한 반복으로 실패. 시간 동기화 쪽에는 눈에 띄는 오류가 없었음.',
        cause:
          '공통: 토큰 발급 시각(iat)이 미래로 판정됨 — 새 인증 코드가 시계 차이 허용 오차 없이 검증. 개발 서버는 서버 시계(date -u)와 IdP 응답 Date 헤더를 비교해 시간 동기화는 정상, 허용 오차 문제만 있었음. 운영 서버는 시계가 1~94초 늦어 두 문제가 겹쳤고, 시간 동기화 서비스를 실제 서비스 계정으로 재현해 보니 보안 조치로 /etc/systemd 권한이 700이 되면서 비root 계정으로 도는 서비스가 설정을 읽지 못하고 조용히 멈춰 있었음. 수동 환경 변수 편집 한 건도 겹쳐 있었음.',
        actions: [
          '운영 서버: 보안 설정(700)은 되돌리지 않고, ACL로 해당 서비스 계정에만 필요한 최소 권한 부여',
          '변경 시각을 접속 기록 · 파일 백업 시각과 맞춰 운영 환경 변수 편집 지점을 찾고 복구',
          '두 서버 공통: 인증 검증에 시계 차이 허용 오차 30초를 다시 넣고, 재발 시 점검 순서를 문서화',
        ],
        result: '보안 수준은 유지한 채 시간 동기화와 로그인 정상화 — 근본 원인까지 닫음',
        lesson: '보안 조치도 변경입니다. 권한을 좁히면 그 권한으로 돌던 비root 서비스부터 서비스 계정으로 확인해야 합니다.',
      },
      {
        title: '서비스 중단이 필요한 변경 작업',
        problem: '챗봇 검색 품질 개선을 위해 검색 데이터(임베딩)를 교체하려면 서비스를 잠시 멈춰야 했음.',
        actions: [
          '사용자가 가장 적은 점심시간에 작업하기로 정하고 사용자에게 미리 공지',
          '되돌릴 수 있도록 작업 직전 시점의 데이터를 백업한 뒤 교체 진행',
        ],
        result: '사용자 영향을 가장 적은 시간대로 한정하고, 언제든 직전 백업으로 되돌릴 수 있는 상태에서 교체',
      },
      {
        title: 'AI 도구 활용과 검증 기준',
        problem:
          '처음 맡은 서버 영역이라 정답을 빨리 찾으려고 AI가 제안한 설정을 충분히 이해하지 못한 채 적용했고, PM이 구조를 물었을 때 제대로 답하지 못했음.',
        actions: [
          '설정 하나마다 "왜 필요한지, 왜 이렇게 만드는지" 설명할 수 있을 때만 적용',
          '명령어로 확인한 값과 전달받은 값을 나눠 기록 — 문서화 중 "실행 중인 컨테이너가 없다"는 판단을 docker ps -a 로 다시 확인해 바로잡음',
          '검증 사례: 로그인 장애 때 AI가 인증 서버 ID 설정을 원인으로 지목했지만, 백엔드 로그에서 같은 설정 그대로 로그인에 성공한 기록을 찾아 원인이 아님을 확인하고 진짜 원인인 서버 시계 문제를 끝까지 추적',
        ],
        result: 'AI의 답은 가설로 두고 로그와 명령어 결과로 확인한 뒤 적용 — 백업 구조의 push 방식, 덤프 백업, 4시간 주기도 이렇게 근거를 세운 결정',
      },
    ],
  },
  {
    id: 'chip-scheduler',
    title: '반도체 공정 지연 위험 재조정 시스템',
    subtitle: 'SKALA · SK AX 기업 연계 프로젝트',
    badge: '기업 연계',
    role: 'Backend · AI 연동 · AI 서버 배포',
    summary:
      '외부 AI가 공정 지연 위험을 주기적으로 재예측하고 재조정 에이전트가 대안을 생성하는 환경에서, 변하는 위험 데이터와 외부 AI 호출 사이의 정합성을 구조적으로 보장하는 백엔드. AI 쪽은 팀이 만든 LangGraph supervisor 구조(위험 분석 → 재조정 → 결정 요약)이고, 이 에이전트 서버를 EKS에 올리는 배포 파이프라인도 맡았습니다.',
    highlights: ['502 남발 → 장애/데이터 상태 구분', '입구·출구 동일 불변 조건 적용', '재조정안 생성 전 흐름 검증', 'AI 서버 GitHub Actions → EKS 배포'],
    ai: '지연 위험 예측 모델(/predict) + 재조정 AI 에이전트(/run) 외부 연동 · risk_id 정합성 동기화',
    period: '2026.04 – 2026.06',
    contribution: '80',
    contributionRole: '외부 AI 연동 · 데이터 정합성 설계 · 위험 그룹핑 · AI 서버 배포',
    stack: ['Spring Boot', 'PostgreSQL', 'External AI API', 'FastAPI', 'Docker', 'GitHub Actions', 'Kubernetes (EKS)'],
    image: skaxDashboard,
    imageCaption: 'chipScheduler — 스케줄 재조정 후보안 대시보드',
    troubles: [
      {
        title: '재조정 API가 502로 실패 — 사실은 정합성 문제',
        problem: '외부 재조정 에이전트(/run) 호출이 502로 실패. 표면상 연동 장애로 보였음.',
        cause:
          'AI가 /predict로 주기적 재예측을 돌리면 위험이 새 risk_id로 재생성되는데, 그룹은 예전 risk_id(member_risk_ids)를 그대로 들고 있어 stale 포인터가 됨. (404 = 사라진 위험, 409 = 큐를 떠난 unit) → 서버 장애가 아니라 "보낸 데이터가 현재 시점과 안 맞는다"는 신호.',
        solution:
          'AI 호출 실패를 의미 단위로 분리. 404·409는 "현재 큐에서 처리 불가능한 데이터 조건"(NotActionableException → 409 + 사유), 진짜 5xx만 AiAgentException → 502로 올림.',
        result: '502 남발 제거 → 로그·모니터링에서 장애 vs 데이터 상태 구분, 원인 추적 가능',
      },
      {
        title: 'unit이 큐를 떠나 409',
        problem: '404를 막아도, 위험 탐지~호출 사이 unit이 다음 step으로 넘어가면 409("큐에 없음")가 남음.',
        cause: '공정 진행 속도 — 그룹을 만든 뒤 unit이 process_queue를 벗어남.',
        solution:
          'process_queue 필터로 현재 대기열에 있는 unit의 위험만 actionable로 간주. 같은 필터를 그룹 생성(입구)과 재동기화(출구) 양쪽에 동일 적용해 같은 불변 조건을 경로 전체에서 강제. actionable 위험도 성공안도 없는 phantom 그룹은 expire 처리(success 옵션이 있으면 보존).',
        result: '409가 날 데이터가 파이프라인에 진입 불가 → success 재조정안 생성까지 전 흐름 검증',
      },
      {
        title: 'AI 에이전트 서버 배포 파이프라인 — GitHub Actions → EKS',
        problem: '팀의 AI 에이전트(LangGraph)는 로컬에서 스크립트로만 돌아, 백엔드가 호출할 서버도 배포 경로도 없었음.',
        actions: [
          '그래프를 FastAPI 서버로 감싸고 /health 엔드포인트 추가',
          'Dockerfile: requirements 를 먼저 복사해 의존성 레이어를 캐싱 — 코드만 바뀌면 pip install 을 다시 하지 않음, 실행에 필요한 app/ 만 이미지에 포함',
          'GitHub Actions: develop 푸시 → 이미지 빌드 · 컨테이너 레지스트리 푸시 → EKS rollout restart → rollout status 로 배포 완료까지 대기해 실패하면 워크플로도 실패',
          'k8s Deployment: /health 로 liveness · readiness 프로브, CPU · 메모리 requests/limits, 키는 Secret 으로 주입',
        ],
        result: 'develop 머지만으로 AI 서버가 EKS에 배포되고, 백엔드는 클러스터 안 Service 주소로 에이전트를 호출',
      },
    ],
  },
  {
    id: 'flow-rag',
    title: 'RAG 기반 문서 검색 시스템',
    subtitle: 'Flow · 팀 프로젝트',
    badge: '팀 프로젝트',
    role: 'AI · Frontend',
    summary: 'LLM과 벡터DB로 사내 문서를 검색하고, 관리자가 문서·카테고리를 손쉽게 운영하도록 돕는 시스템.',
    highlights: ['Weaviate 기반 RAG 파이프라인', '문장 단위 청킹 재설계', 'React Query 캐싱 · 낙관적 갱신'],
    ai: 'Weaviate 벡터DB 기반 RAG 파이프라인 + 문장 청킹 전략 최적화',
    period: '2025.07 – 2025.08',
    contribution: '80',
    contributionRole: '관리자 화면(FE) 전반 · 검색 결과 UX',
    stack: ['React', 'TypeScript', 'Java', 'RAG', 'Weaviate', 'React Query'],
    image: 'https://i.imgur.com/wsPRSOS.png',
    imageCaption: '문서 관리 화면',
    troubles: [
      {
        title: '과도한 리렌더와 중복 요청',
        problem: '관리자 테이블에서 필터·입력이 바뀔 때마다 불필요한 리렌더와 중복 API 호출이 발생.',
        cause: '서버 상태와 UI 상태가 한 곳에서 관리되어 의존성이 얽힘.',
        solution: 'React Query로 서버 상태를 분리·캐싱하고 쿼리 키를 정규화, 변경 작업에 Optimistic Update 적용.',
        code: `const { mutate } = useMutation({
  mutationFn: updateDoc,
  onMutate: async (next) => {
    await qc.cancelQueries({ queryKey: ['docs'] })
    const prev = qc.getQueryData(['docs'])
    qc.setQueryData(['docs'], (d) => patch(d, next)) // 낙관적 갱신
    return { prev }
  },
  onError: (_e, _v, ctx) => qc.setQueryData(['docs'], ctx.prev),
})`,
        result: '체감 지연 최소화 · 중복 요청 감소',
      },
      {
        title: 'RAG 검색 정확도 부족',
        problem: '검색 결과가 질문 의도와 어긋나 정확도가 낮았음.',
        cause: '청킹 단위가 부적절해 문맥이 끊기거나 과하게 묶임.',
        solution: '문장 단위 청킹으로 재설계하고 임베딩 전략을 비교 실험해 최적 조합 선정.',
        result: '문맥이 끊기던 검색 결과를 질문 의도에 맞는 문단 단위로 개선',
      },
    ],
    link: 'https://github.com/ThunderEleven-Flow',
  },
  {
    id: 'home-protector',
    title: '전세사기 위험 분석 플랫폼',
    subtitle: 'HomeProtector · 팀 프로젝트',
    badge: '팀 프로젝트',
    role: 'AI · Full-Stack',
    summary:
      '전세 계약 전, 등기부등본·시세 데이터를 분석해 사기 위험을 예측하고 그 근거까지 사용자에게 설명하는 플랫폼.',
    highlights: ['XGBoost · SHAP 위험 예측', 'Gemini로 예측 근거 설명', 'OCR 등기부등본 분석'],
    ai: 'XGBoost·SHAP 위험 예측 + Gemini LLM 근거 생성 + OCR 문서 분석',
    period: '2025.03 – 2025.06',
    contribution: '80',
    contributionRole: 'AI 모델링 · OCR 파이프라인 · 결과 화면(FE)',
    stack: ['Python', 'XGBoost', 'SHAP', 'Gemini API', 'OCR', 'React', 'Zustand'],
    image: 'https://i.imgur.com/aRaEeSc.png',
    imageCaption: '분석 결과 화면',
    troubles: [
      {
        title: 'Kakao 소셜 로그인 중복 호출',
        problem: '소셜 로그인 콜백이 간헐적으로 2번 실행되어 토큰 재발급과 상태 꼬임이 발생.',
        cause: 'React 18 StrictMode의 개발 모드 이중 마운트로 useEffect 내 로그인 처리가 2회 실행됨.',
        solution: '1회 실행을 보장하는 ref 가드를 추가하고 로그인 콜백을 effect 의존성에서 분리.',
        code: `const ran = useRef(false)
useEffect(() => {
  if (ran.current) return      // StrictMode 이중 실행 방지
  ran.current = true
  handleKakaoLogin(code)
}, [])`,
        result: '중복 호출 제거 → 로그인 실패·상태 꼬임 해소',
      },
      {
        title: 'LLM 토큰 비용 과다',
        problem: 'Gemini로 위험 근거를 생성할 때 토큰 사용량과 호출 비용이 과도하게 발생.',
        cause: '매 요청마다 전체 SHAP 출력과 문맥을 그대로 프롬프트에 포함.',
        solution: '상위 기여 변수만 추출해 프롬프트를 구조화하고, 동일 입력에 대한 응답을 캐싱.',
        result: '프롬프트 축소 · 동일 입력 캐싱으로 호출당 토큰 사용량 절감',
      },
      {
        title: 'OCR 인식 정확도 저조',
        problem: '등기부등본 을구의 근저당권·채권최고액 등 핵심 항목이 자주 오인식됨.',
        cause: '문서 해상도·기울기·레이아웃 편차로 인식 품질이 일정하지 않음.',
        solution: '이미지 전처리(이진화·기울기 보정)와 추출값 검증 규칙을 추가.',
        result: '핵심 항목 추출 안정화 · 오인식 값은 검증 규칙으로 걸러냄',
      },
    ],
    link: 'https://github.com/Commeliers/commeliers-web',
  },
]
