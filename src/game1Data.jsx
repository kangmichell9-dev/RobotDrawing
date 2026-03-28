export const GAME1_LEVELS = [
  {
    id: 1,
    title: "형태 1",
    instructions: [
      "도화지 가운데에 큰 동그라미 한 개를 그리세요.",
      "큰 동그라미의 윗부분 양옆에 세모를 한 개씩 그리세요.",
      "큰 동그라미 안의 위쪽에 작은 동그라미 두 개를 그리세요.",
      "작은 동그라미 두 개 아래에 거꾸로 된 세모를 한 개 그리세요.",
      "거꾸로 된 세모 양옆에 짧은 가로 선을 세 개씩 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <polygon points="25,35 15,10 40,28" fill="#F92A82" />
        <polygon points="75,35 85,10 60,28" fill="#F92A82" />
        <circle cx="50" cy="55" r="30" fill="#FFE75E" />
        <circle cx="40" cy="50" r="3" fill="#490B3D" stroke="none" />
        <circle cx="60" cy="50" r="3" fill="#490B3D" stroke="none" />
        <polygon points="46,56 54,56 50,62" fill="#490B3D" stroke="none" />
        <path d="M 15 60 L 30 65 M 15 70 L 30 70 M 15 80 L 30 75 M 85 60 L 70 65 M 85 70 L 70 70 M 85 80 L 70 75" stroke="#490B3D" />
      </svg>
    )
  },
  {
    id: 2,
    title: "형태 2",
    instructions: [
      "도화지 가운데에 커다란 정사각형 한 개를 그리세요.",
      "큰 정사각형의 윗변 위에 커다란 세모 한 개를 붙여 그리세요.",
      "큰 정사각형 가운데에 세로로 긴 직사각형 한 개를 그리세요.",
      "큰 정사각형 안의 왼쪽 위와 오른쪽 위에 각각 작은 사각형을 그리세요.",
      "두개의 작은 사각형 안에 더하기(+) 모양을 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <polygon points="10,45 50,15 90,45" fill="#F27A18" />
        <rect x="20" y="45" width="60" height="50" fill="#FFE75E" />
        <rect x="42.5" y="65" width="15" height="30" fill="#490B3D" />
        <rect x="25" y="55" width="15" height="15" fill="#4CB5F5" />
        <rect x="60" y="55" width="15" height="15" fill="#4CB5F5" />
        <path d="M 32.5 55 L 32.5 70 M 25 62.5 L 40 62.5" stroke="#490B3D" />
        <path d="M 67.5 55 L 67.5 70 M 60 62.5 L 75 62.5" stroke="#490B3D" />
      </svg>
    )
  },
  {
    id: 3,
    title: "형태 3",
    instructions: [
      "도화지 위쪽 가운데에 작은 동그라미 한 개를 그리세요.",
      "작은 동그라미 위로 길쭉한 타원형 한 개를 붙여서 그리세요.",
      "작은 동그라미 양옆으로 비스듬히 뻗어나가는 타원형 두 개를 대칭으로 붙이세요.",
      "작은 동그라미 아래 방향으로도 비스듬히 뻗는 타원형 두 개를 대칭으로 붙이세요.",
      "작은 동그라미 밑에서 아래로 곧게 내려가는 긴 선을 한 개 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" width="100%" height="100%">
        <line x1="50" y1="50" x2="50" y2="100" stroke="#4BB543" strokeWidth="5" strokeLinecap="round" />
        <g stroke="#490B3D" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <ellipse cx="50" cy="28" rx="12" ry="22" fill="#F92A82" />
          <ellipse cx="71" cy="43" rx="12" ry="22" transform="rotate(72 71 43)" fill="#F92A82" />
          <ellipse cx="63" cy="68" rx="12" ry="22" transform="rotate(144 63 68)" fill="#F92A82" />
          <ellipse cx="37" cy="68" rx="12" ry="22" transform="rotate(-144 37 68)" fill="#F92A82" />
          <ellipse cx="29" cy="43" rx="12" ry="22" transform="rotate(-72 29 43)" fill="#F92A82" />
          <circle cx="50" cy="50" r="13" fill="#FFE75E" />
        </g>
      </svg>
    )
  },
  {
    id: 4,
    title: "형태 4",
    instructions: [
      "도화지 아래쪽에 커다란 동그라미 한 개를 그리세요.",
      "커다란 동그라미 위에 조금 작은 동그라미 한 개를 올려서 그리세요.",
      "위에 있는 동그라미 안의 위쪽에 아주 작은 동그라미 두 개를 나란히 그리세요.",
      "아주 작은 동그라미 두 개 아래에 오른쪽을 향하는 긴 삼각형을 한 개 그리세요.",
      "아래에 있는 커다란 동그라미 가운데에 작은 점 세 개를 위아래로 나란히 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <circle cx="50" cy="70" r="25" fill="#fff" />
        <circle cx="50" cy="35" r="18" fill="#fff" />
        <circle cx="43" cy="30" r="2" fill="#490B3D" stroke="none" />
        <circle cx="57" cy="30" r="2" fill="#490B3D" stroke="none" />
        <polygon points="50,35 65,37 50,39" fill="#F27A18" />
        <circle cx="50" cy="55" r="3" fill="#4CB5F5" />
        <circle cx="50" cy="68" r="3" fill="#4CB5F5" />
        <circle cx="50" cy="81" r="3" fill="#4CB5F5" />
      </svg>
    )
  },
  {
    id: 5,
    title: "형태 5",
    instructions: [
      "도화지 가운데에 가로로 긴 직사각형 한 개를 그리세요.",
      "직사각형의 왼쪽 변과 오른쪽 변에 반원을 한 개씩 붙여 그리세요.",
      "직사각형 윗변 가운데에 짧은 세로 선을 그리고, 그 끝에 작은 동그라미를 그리세요.",
      "직사각형 안의 위쪽에 작은 정사각형 두 개를 양옆에 나란히 그리세요.",
      "두 개의 정사각형 아래에 짧은 가로 선(-) 한 개를 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <path d="M 50 15 L 50 35" stroke="#490B3D" />
        <circle cx="50" cy="15" r="5" fill="#F92A82" />
        <path d="M 20 45 A 10 10 0 0 0 20 65" fill="#4CB5F5" />
        <path d="M 80 45 A 10 10 0 0 1 80 65" fill="#4CB5F5" />
        <rect x="20" y="35" width="60" height="40" rx="3" fill="#e0e0e0" />
        <rect x="30" y="45" width="10" height="10" fill="#FFE75E" />
        <rect x="60" y="45" width="10" height="10" fill="#FFE75E" />
        <path d="M 35 65 L 65 65" stroke="#490B3D" strokeWidth="4" />
      </svg>
    )
  },
  {
    id: 6,
    title: "형태 6",
    instructions: [
      "도화지 아래에 가로로 아주 긴 직사각형 한 개를 그리세요.",
      "직사각형 아래 양쪽 끝 밑에 커다란 동그라미를 한 개씩 그리세요.",
      "직사각형 윗변 한가운데에 사다리꼴을 한 개 올려 그리세요.",
      "아래에 그렸던 커다란 동그라미 두 개 안에 구멍처럼 작은 동그라미를 한 개씩 더 그리세요.",
      "제일 긴 직사각형의 왼쪽 끝부분 바깥에 짧은 가로 선 세 개를 띄워서 나란히 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <polygon points="35,35 65,35 75,55 25,55" fill="#4CB5F5" />
        <rect x="20" y="55" width="65" height="20" rx="3" fill="#F92A82" />
        <circle cx="35" cy="75" r="10" fill="#490B3D" />
        <circle cx="35" cy="75" r="4" fill="#fff" />
        <circle cx="70" cy="75" r="10" fill="#490B3D" />
        <circle cx="70" cy="75" r="4" fill="#fff" />
        <path d="M 5 60 L 15 60 M 5 65 L 15 65 M 5 70 L 15 70" stroke="#490B3D" />
      </svg>
    )
  },
  {
    id: 7,
    title: "형태 7",
    instructions: [
      "도화지 가운데에 세로로 긴 직사각형 한 개를 세워 그리세요.",
      "직사각형 윗부분에 딱 맞게 큰 세모를 한 개 올려 그리세요.",
      "직사각형의 왼쪽 아래와 오른쪽 아래 바깥에 직각삼각형을 한 개씩 붙여 그리세요.",
      "직사각형의 맨 아랫변 선에 맞춰서 밑을 향하는 뾰족한 역삼각형 세 개를 나란히 그리세요.",
      "가운데 세워진 가장 큰 직사각형 안에 동그라미 한 개를 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <rect x="35" y="40" width="30" height="30" fill="#4CB5F5" />
        <polygon points="35,40 50,15 65,40" fill="#F92A82" />
        <polygon points="35,70 20,90 35,50" fill="#F92A82" />
        <polygon points="65,70 80,90 65,50" fill="#F92A82" />
        <path d="M 35 70 L 40 95 L 45 80 L 50 95 L 55 80 L 60 95 L 65 70 Z" fill="#F27A18" />
        <circle cx="50" cy="55" r="8" fill="#FFE75E" />
      </svg>
    )
  },
  {
    id: 8,
    title: "형태 8",
    instructions: [
      "도화지 아래쪽에 가로로 아주 길고 얇은 직사각형 한 개를 그리세요.",
      "직사각형 윗변의 양쪽 끝에서 위쪽으로 긴 직선 두 개를 올라가게 그리세요.",
      "두 직선 윗부분을 알파벳 'W' 모양처럼 지그재그 선으로 덮어 연결하세요.",
      "'W' 자 모양 지그재그 선에서 뾰족하게 튀어 올라온 세 곳에 아주 작은 동그라미를 한 개씩 그리세요.",
      "맨 처음에 그렸던 길쭉한 바닥 직사각형 가운데에 마름모(다이마몬드)를 한 개 쏙 들어가게 그리세요."
    ],
    answerSvg: (
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width="100%" height="100%">
        <rect x="15" y="70" width="70" height="15" fill="#F27A18" />
        <polygon points="15,70 15,30 35,50 50,20 65,50 85,30 85,70" fill="#FFE75E" />
        <circle cx="15" cy="27" r="5" fill="#F92A82" />
        <circle cx="50" cy="17" r="5" fill="#4CB5F5" />
        <circle cx="85" cy="27" r="5" fill="#4BB543" />
        <polygon points="50,72 54,77.5 50,83 46,77.5" fill="#fff" stroke="none" />
      </svg>
    )
  }
];
