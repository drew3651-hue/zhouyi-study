# 易 · 변화의 서재
주역 64괘의 원문, 자체 한국어 읽기와 변화 구조를 오가며 장기적으로 공부하는 반응형 정적 웹 앱입니다.

- GitHub Pages에서 로그인 없이 접근. 외부 서버, 외부 폰트, 분석 코드 없음.
- 기록은 LocalStorage에만 저장. JSON 백업을 사용자 기기 간 이동할 수 있음.
- 데이터 배열은 **초효 → 상효** 순서(양=1, 음=0). 호괘=2~4효 하괘와 3~5효 상괘, 착괘=전효 반전, 종괘=배열 뒤집기, 지괘=선택 동효만 반전.
- 원문 전사 초안: muyen/decoding-iching, bollwarm/ZHOUYI 계열 데이터의 고전 한문 원문. https://github.com/muyen/decoding-iching/blob/main/data/zhouyi-64gua/zhouyi_64gua.json
- 괘상·관계 검증 자료: https://github.com/qingshano/yijing-data (MIT).
- 64괘 전사 대조: https://zh.wikisource.org/wiki/周易 (각 괘 링크 및 대조 차이는 데이터에 보존). 원문은 공개 영역의 고전이며 위키문헌의 전사 및 편집 표기는 CC BY-SA 4.0에 따름. https://creativecommons.org/licenses/by-sa/4.0/
- 참고: https://ctext.org/book-of-changes/zh ; https://zh.wikisource.org/wiki/周易正義 ; 왕필 周易注 및 周易略例, 정이 伊川易傳, 주희 周易本義.
- 자체 한국어 해설은 학습용 초벌 해석으로 사료 비판·전문가 교감 전 단계임. 64괘·384효·괘 조합을 구조적으로 검증했으며, 원전 대조 시 발견한 139개 문구 차이를 기록하고 일부 명백한 오자를 수정함. 모든 문구 및 한자 독음이 확정적으로 검증되었다는 뜻은 아님. 현대 저작권 번역서는 복제하지 않음.

## 개발 및 확장

```sh
python build_data.py
node test-core.js
python -m http.server 8000
```

- `data/raw.json`: 최초 한문 원문 전사.
- `data/lessons.tsv`: 64괘 별 한국어 서사/초벌 직역/육효 노트/질문/단어/태그 (파이프 구분, 육효는 세미콜론).
- `data/readings.txt`: 괘사 한국 한자 독음.
- `data/commentary.tsv`: 단전·상전 해설.
- `data/context.txt`: 역사 문화 맥락.
- `data/comparison.json`: 두 전자 전사 사이의 차이.
- `build_data.py`로 위 데이터 합성하여 `data/hexagrams.json` 생성. 사용자의 개인 데이터는 해당 파일에 절대 넣지 말 것.

추후 권차와 원문을 확인해 괘별 왕필·정이·주희 주석을 상세 비교하고, 문헌학 및 독음 검토를 통해 점차 개선할 수 있음.

## 입문 학습 확장 (v2)

- 64괘별 상괘/하괘의 위치와 자연 장면을 구분하고, 대상전의 상징(손=바람/나무 등)을 설명합니다.
- 고전 일화 64개는 각기 출처·권편·검색어를 표시합니다. 고전의 역사적 사실성, 주역 본문과의 직접적 관련 여부는 별도로 구별하며, 연결 해설은 자체 학습용입니다.
- `data/story-scenes.tsv`를 편집하고 `python build_stories.py`를 실행하면 `data/story-scenes.json`으로 생성됩니다. 기존 괘 데이터 및 LocalStorage 키는 유지됩니다.
- `node test-stories.js`는 64개 이야기의 순서, 64괘의 효 배열/이름, URL 및 필수 필드 일치 여부를 점검합니다.

## 서재 문답 (v3)

- 모든 페이지 상단의 질문하기 버튼. 상세 페이지 괘를 자동 선택하며, 번호/괘명, 기초 개념, 괘상, 효사, 괘사, 단전·상전, 고전 일화, 관련 괘 검색과 비교를 지원합니다. 답변 근거는 기존 64괘 JSON이며 자체 해석/원문을 구분합니다.
- 기본 문답은 규칙·검색 기반으로, 자유로운 생성형 AI나 실시간 외부 검색이 아닙니다. 질문을 해석하지 못하면 괘를 지정하도록 안내합니다.
- 선택형 기기 내 AI(실험): 명시적 다운로드 동의 후 WebLLM 0.2.89와 Qwen2.5 0.5B를 전용 Worker에서 로드합니다. 네트워크 연결은 모델/라이브러리 다운로드 시에 필요하며 질문과 공개 자료 발췌문을 브라우저 안에서 추론합니다. 모델은 오답을 낼 수 있고, WebGPU 및 메모리/작업자 지원에 따라 동작하지 않을 수 있습니다. 사용할 수 없어도 자료 기반 답변은 유지됩니다. 질문을 외부 AI API로 보내지 않으며 API 키는 없습니다. 실제 학습 기록/일기와 분리하며 대화는 메모리에만 유지합니다.
- `node test-qa.js`로 64괘별 질문, 문맥 연결 및 모호한 괘 이름을 검증합니다.
