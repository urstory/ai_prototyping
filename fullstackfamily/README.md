# FullstackFamily

전문 강사들과 함께하는 체계적인 풀스택 개발 교육 플랫폼

## 🚀 기술 스택

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS v4
- **개발 도구**: ESLint, PostCSS

## 📦 프로젝트 구조

```
fullstackfamily/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # 루트 레이아웃
│   │   └── page.tsx           # 홈페이지
│   ├── components/            # React 컴포넌트
│   │   ├── layout/           # 레이아웃 컴포넌트
│   │   ├── navigation/       # 네비게이션 컴포넌트
│   │   └── ui/              # UI 컴포넌트
│   ├── constants/            # 디자인시스템 상수
│   ├── styles/              # 전역 스타일
│   └── types/               # TypeScript 타입 정의
├── public/                  # 정적 파일
└── package.json
```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary Blue**: `#35C5F0`
- **LINE Green**: `#00C73C` 
- **Text Black**: `#2F3438`
- **Text Gray**: `#757575`
- **Background Gray**: `#F5F7FA`

### 폰트
- **브랜드 폰트**: Pretendard
- **시스템 폰트**: Apple SD Gothic, Roboto

### 스페이싱
8pt 그리드 시스템 기반으로 일관된 간격 적용

## 🛠️ 개발 환경 설정

### 필수 요구사항
- Node.js 18.17 이상
- npm 또는 yarn

### 설치 및 실행

1. 의존성 설치
```bash
npm install
```

2. 개발 서버 실행
```bash
npm run dev
```

3. 브라우저에서 확인
```
http://localhost:3000
```

### 빌드 및 배포

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# 린트 검사
npm run lint
```

## 🏗️ 주요 기능

### 헤더 및 네비게이션
- **PC**: GNB(80px) + LNB(52px) 2단 구조
- **모바일**: 고정 헤더(52px) + 사이드 네비게이션
- 호버 기반 GNB-LNB 연동
- 아코디언 형태의 모바일 메뉴

### 메인 페이지 구성
- 히어로 섹션
- 인기 강의 카드
- 카테고리별 강의 분류
- 인기 강사 소개
- 학습 성과 통계
- CTA 섹션

### 반응형 디자인
- 모바일 우선 설계
- Tailwind CSS 브레이크포인트 활용
- 터치 친화적 인터페이스

## 🔧 개발 가이드

### 컴포넌트 작성 규칙
1. TypeScript 인터페이스 정의
2. Props 기본값 설정
3. 디자인시스템 상수 활용
4. 접근성 고려

### 스타일링 가이드
1. Tailwind CSS 유틸리티 클래스 우선 사용
2. 커스텀 CSS는 globals.css에 정의
3. 디자인시스템 변수 활용

### 폴더 구조 규칙
- `components/`: 재사용 가능한 컴포넌트
- `constants/`: 상수 및 설정값
- `types/`: TypeScript 타입 정의
- `styles/`: 전역 스타일

## 📱 브라우저 지원

- Chrome (최신 2개 버전)
- Firefox (최신 2개 버전)
- Safari (최신 2개 버전)
- Edge (최신 2개 버전)

## 🤝 기여하기

1. 이슈 생성 또는 확인
2. 기능 브랜치 생성
3. 변경사항 커밋
4. Pull Request 생성

## 📄 라이선스

This project is licensed under the MIT License.

## 📞 문의

프로젝트 관련 문의사항은 이슈를 통해 남겨주세요.
