
  # 인버터 전문 기업 SISO

  This is a code bundle for 인버터 전문 기업 SISO. The original project is available at https://www.figma.com/design/R5AbBQ2RZ7mLbrWdB9mimw/%EC%9D%B8%EB%B2%84%ED%84%B0-%EC%A0%84%EB%AC%B8-%EA%B8%B0%EC%97%85-SISO.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## 검색엔진·AI 검색 대응 (AEO·GEO)

  검색엔진과 AI(ChatGPT·Claude·Perplexity 등)가 회사 정보를 정확히 읽고 옮기도록 공개 표준만 씁니다. 숨긴 문구나 AI에게 지시하는 문장은 넣지 않습니다.

  - `index.html` 의 `<div id="seo-static">`: 자바스크립트를 실행하지 않는 수집기를 위한 본문 사본입니다. 화면 내용과 같은 문장이어야 하며, 화면 문구를 크게 바꾸면 여기도 같이 고칩니다. 브라우저에서는 React 화면이 이 사본을 대신합니다.
  - `index.html` 의 구조화 데이터(JSON-LD): 회사 정보·영업 시간·서비스 목록·자주 묻는 질문. 전화·주소·영업 시간이 바뀌면 여기도 고칩니다.
  - 자주 묻는 질문: `src/faq.ts` 에서 고치고, 같은 문장을 `index.html` 의 JSON-LD(FAQPage)와 `seo-static` 사본, `public/llms.txt` 에도 반영합니다.
  - `public/llms.txt`: AI가 읽는 회사 요약. 사이트에 적힌 사실만 적습니다.
  - `public/robots.txt`: 검색엔진·AI 수집기 모두 허용. `public/sitemap.xml` 의 `lastmod` 는 큰 수정 때 날짜를 바꿉니다.

  ## 사진 바꾸는 방법

  `src/assets/photos` 폴더에 아래 **파일 이름** 그대로 사진을 올리면, 다음 배포 때 홈페이지 사진이 자동으로 바뀝니다.

  1. GitHub에서 `src/assets/photos` 폴더로 이동 → **Add file → Upload files**
  2. 파일 이름을 아래 표의 이름으로 맞춰서 업로드 (예: 공장등록증은 `factory-registration.jpg`)
  3. 같은 이름의 파일이 있으면 덮어써집니다. 확장자는 jpg, jpeg, png, webp 모두 가능하지만, 같은 이름은 한 개만 두세요.
  4. 사진 한 장은 **가로·세로 1600px 이하, 500KB 이하**를 권장합니다. 휴대폰 원본(3~10MB)을 그대로 올리면 페이지가 느려집니다.
  5. 올리기 전에 워터마크를 넣습니다: `python scripts/watermark.py 사진파일` (사진 가운데에 옅은 SISO 로고와 www.mariv.shop, 촬영 정보도 지워짐). 같은 사진에 두 번 돌리지 마세요.

  - 공장등록증(`factory-registration`)과 제작 사례(`case-1`~`case-16`)는 사진을 올린 칸만 화면에 나타납니다.
  - 공장등록증은 반드시 대표자 생년월일·주소, 접수번호, 진위확인 코드를 가린 사본을 올리세요.
  - 협력 파트너 문구는 `src/components/ReferencesSection.tsx`, 공장등록 정보와 생산 체계는 `src/components/FactorySection.tsx`에서 바꿉니다.
  - 협력 파트너와 취급 인버터 브랜드 로고는 `src/assets/logos/`에 있습니다. 고객사 로고는 사용 허락을 받은 뒤에만 넣습니다.
  - 제작 사례의 제목·설명 문구는 `src/siteImages.ts`의 `label`, `sub`에서 바꿉니다.
  - 사진 저장 방지: 사진 위 우클릭·끌기·길게 눌러 저장은 막혀 있습니다(`src/App.tsx`, `src/styles/globals.css`). 캡처는 막을 수 없어 워터마크로 보완합니다.
  - `service-cooling-tower`는 실제 사진이 없어 AI로 만든 설비 예시 이미지입니다. 실제 시공 사진이 생기면 교체하세요.

  | 위치 | 파일 이름 | 내용 | 현재 |
  |---|---|---|---|
  | 첫 화면 배경 | `hero` | 실제 제어반 사진 | 있음 |
  | 제작 납품 섹션 | `partner-team` | 현장 시운전 | 있음 |
  | 제작 납품 섹션 | `partner-work` | 제어반 배선·조립 | 있음 |
  | 제작 납품 섹션 | `partner-panel` | 회로·시퀀스 설계 (실제 도면 발췌, png · 누르면 `src/assets/drawings/sld-full.png` 전체 도면) | 있음 |
  | 공장등록·생산 섹션 | `factory-registration` | 공장등록증명서 (개인정보 가림본) | 있음 |
  | 설비별 제어반 | `service-pump` | 펌프 | 있음 |
  | 설비별 제어반 | `service-ahu` | 공조기 | 있음 |
  | 설비별 제어반 | `service-cooling-tower` | 냉각탑 (AI 설비 예시 이미지) | 있음 |
  | 설비별 제어반 | `service-fan` | 팬·송풍기 | 있음 |
  | 설비별 제어반 | `service-mcc` | MCC·순환펌프 자동화 시스템 | 있음 |
  | 제작 사례 | `case-1` | LS 인버터 제어반 | 있음 |
  | 제작 사례 | `case-2` | 인버터 제어반 3면 구성 | 있음 |
  | 제작 사례 | `case-3` | 댄포스 인버터 제어반 | 있음 |
  | 제작 사례 | `case-4` | 펌프 설비 적용 현장 | 있음 |
  | 제작 사례 | `case-5` | 공조기 인버터 제어반 일괄 제작 | 있음 |
  | 제작 사례 | `case-6` | 옥외 STS 인버터 제어반 | 있음 |
  | 제작 사례 | `case-7` | 인버터 제어반 다면 구성 | 있음 |
  | 제작 사례 | `case-8` | 인버터 제어반 3면 동시 제작 | 있음 |
  | 제작 사례 | `case-9` | 배기팬 인버터·바이패스 제어반 | 있음 |
  | 제작 사례 | `case-10` | HMI 감시형 제어반 | 있음 |
  | 제작 사례 | `case-11` | 공조기 인버터 제어반 | 있음 |
  | 제작 사례 | `case-12` | ABB 인버터 제어반 | 있음 |
  | 제작 사례 | `case-13` | 옥외 STS 공조기 제어반 | 있음 |
  | 제작 사례 | `case-14` | 공조기 인버터 제어반 (ABB) | 있음 |
  | 제작 사례 | `case-15` | 팬 인버터 2회로 제어반 | 있음 |
  | 제작 사례 | `case-16` | 다회로 분기 제어반 | 있음 |
  | 공조기 부가 제어 | `service-humidifier` / `service-heater` / `service-ec-fan` | 가습기 / 전기 히터 / EC 팬 | 있음 |
