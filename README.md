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
