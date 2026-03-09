# Vietnam Food Quiz

베트남 식당 회화 퀴즈 웹앱입니다. Vite + React + Tailwind CSS + lucide-react 기반으로 구성되어 있으며, Vercel에 바로 배포할 수 있습니다.

## 1) 로컬 실행

```bash
npm install
npm run dev
```

## 2) 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 3) Vercel 배포

### 방법 A. GitHub 연동
1. 이 폴더를 GitHub 저장소에 업로드
2. Vercel 로그인
3. `Add New Project` 클릭
4. GitHub 저장소 연결
5. Framework Preset이 Vite로 잡히는지 확인
6. Deploy 클릭

### 방법 B. Vercel CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

## 포함된 수정 사항
- `navigator.clipboard.writeText()`로 실제 공유 링크 복사 동작 반영
- 오답 선택 시 잘못 눌린 선택지만 빨간색으로 표시되도록 수정
- Vercel 배포에 필요한 기본 프로젝트 구조 추가
