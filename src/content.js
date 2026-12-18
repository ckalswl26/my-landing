const content = {
  brand: '이음',
  navigation: [
    { label: '이음이 필요한 이유', href: '#problem' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '이용 대상', href: '#for-you' },
  ],
  navigationLabel: '주요 메뉴',
  headerCta: '오픈 소식 보기',
  theme: {
    dark: '다크 모드',
    light: '라이트 모드',
    switchToDark: '다크 모드로 전환',
    switchToLight: '라이트 모드로 전환',
  },
  hero: {
    eyebrow: '가족을 위한 사후행정 도우미',
    title: '가족을 위한 첫걸음,\n이음이 차분히 돕겠습니다.',
    description:
      '사후행정의 일정과 서류 절차를 정리해 드리고, 필요한 서류 작성과 제출을 자동화합니다.',
    cta: '오픈 전에 등록하기',
    note: '오픈 소식을 이메일로 안내해 드립니다.',
    visualLabel: '복잡한 절차를 차분히 정리하는 이음',
    visualSteps: ['일정 확인', '서류 준비', '제출 지원'],
    visualCaption: '하나씩, 차분하게',
  },
  problem: {
    id: 'problem',
    eyebrow: '먼저, 공감부터',
    title: '바쁜 일상 속에서\n사후행정을 놓치기 쉽습니다.',
    description: '사후행정은 처리 일정에 맞춰 여러 절차를 진행해야 합니다.',
    cards: [
      '근무 때문에 정해진 일정과 절차를 놓칠 수 있습니다.',
      '어떤 서류가 필요한지 어떻게 진행해야 하는지 알기 어려울 수 있습니다.',
      '가족의 일과 해야 할 일을 함께 챙겨야 할 때 부담이 커질 수 있습니다.',
    ],
  },
  approach: {
    id: 'how-it-works',
    eyebrow: '이음의 도움',
    title: '이음은 사후행정의 흐름을\n차분하게 정리합니다.',
    description:
      '절차를 확인하고 필요한 서류를 준비하며 제출 과정까지 AI를 활용해 도울 수 있도록 구성했습니다.',
    steps: [
      {
        title: '일정 정리',
        description: '사후행정을 처리하는 데 필요한 일정과 절차를 정리합니다.',
      },
      {
        title: '서류 작성',
        description: '필요한 서류를 작성하는 데 AI가 도움을 줍니다.',
      },
      {
        title: '제출 지원',
        description: '서류 제출 절차를 자동화해 처리 흐름을 간소화합니다.',
      },
    ],
  },
  faq: {
    id: 'faq',
    eyebrow: '궁금한 점을 확인해 보세요',
    title: '자주 묻는 질문',
    questions: [
      {
        question: '이음은 어떤 서비스인가요?',
        answer:
          '이음은 가족의 사후행정에 필요한 일정과 절차를 정리하고, 서류 작성부터 제출까지 돕는 서비스입니다.',
      },
      {
        question: '이음은 어떤 도움을 주나요?',
        answer:
          '진행해야 할 일정과 필요한 서류를 확인하고, AI를 활용해 서류 작성과 제출 절차를 간편하게 진행할 수 있도록 돕습니다.',
      },
      {
        question: '이용 대상은 누구인가요?',
        answer:
          '근무와 일상 속에서 가족의 사후행정을 준비해야 하는 4050세대가 이음을 활용할 수 있습니다.',
      },
    ],
  },
  benefits: {
    eyebrow: '이음이 전하는 가치',
    title: '꼭 필요한 절차에\n더 집중할 수 있도록 돕습니다.',
    description: '복잡한 사후행정 과정에서 일정 확인과 서류 준비를 이음이 지원합니다.',
    cards: [
      {
        title: '놓치기 쉬운 일정 정리',
        description: '처리해야 할 절차를 일정에 따라 확인할 수 있습니다.',
      },
      {
        title: '간편한 서류 준비',
        description: '필요한 서류 작성에 AI가 도움을 줍니다.',
      },
      {
        title: '안정적인 진행 지원',
        description: '안전하고 간편한 사후행정 처리를 목표로 합니다.',
      },
    ],
  },
  audience: {
    id: 'for-you',
    eyebrow: '누구를 위한 서비스인가요?',
    title: '가족의 사후행정을 준비하는\n4050세대를 위한 이음입니다.',
    description: '근무와 일상 속에서 사후행정을 진행해야 하는 상황에서 이음을 활용할 수 있습니다.',
    flowTitle: '이용 흐름',
    steps: [
      '사후행정 절차를 확인합니다.',
      '일정과 필요한 서류를 정리합니다.',
      'AI의 도움을 받아 서류 작성 및 제출을 진행합니다.',
    ],
  },
  waitlist: {
    id: 'waitlist',
    eyebrow: '곧 만나요',
    title: '이음 오픈 소식,\n가장 먼저 받아보세요.',
    description: '오픈 전 등록하고 이음의 소식을 이메일로 확인하세요.',
    cta: '오픈 전에 등록하기',
    notice: '대기자 등록은 준비 중입니다. 오픈 소식을 기다려 주세요.',
  },
  footer: '가족의 곁에서, 이음',
}

export default content
