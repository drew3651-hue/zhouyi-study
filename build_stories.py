"""Generate the separate, independently editable beginner-study dataset."""
import json
from pathlib import Path
from urllib.parse import quote
base=Path(__file__).parent
original=json.loads((base/'data/hexagrams.json').read_text())
readings="""건위천 곤위지 수뢰둔 산수몽 수천수 천수송 지수사 수지비 풍천소축 천택리 지천태 천지비 천화동인 화천대유 지산겸 뇌지예 택뢰수 산풍고 지택림 풍지관 화뢰서합 산화비 산지박 지뢰복 천뢰무망 산천대축 산뢰이 택풍대과 감위수 리위화 택산함 뇌풍항 천산둔 뇌천대장 화지진 지화명이 풍화가인 화택규 수산건 뇌수해 산택손 풍뢰익 택천쾌 천풍구 택지췌 지풍승 택수곤 수풍정 택화혁 화풍정 진위뢰 간위산 풍산점 뇌택귀매 뇌화풍 화산려 손위풍 태위택 풍수환 수택절 풍택중부 뇌산소과 수화기제 화수미제""".split()
books={'史記':'사기(史記)','論語':'논어(論語)','孟子':'맹자(孟子)','莊子':'장자(莊子)','韓非子':'한비자(韓非子)','列子':'열자(列子)','呂氏春秋':'여씨춘추(呂氏春秋)','晏子春秋':'안자춘추(晏子春秋)','春秋左傳正義':'좌전(左傳) · 춘추좌전정의','曹劌論戰':'좌전(左傳)','鄒忌諷齊王納諫':'전국책(戰國策)','齊人有馮諼者':'전국책(戰國策)'}
out=[]
for line in (base/'data/story-scenes.tsv').read_text().splitlines():
 n,scene,interpretation,title,genre,path,passage,story,connection=line.split('|')
 n=int(n);old=original[n-1]
 book=books.get(path.split('/')[0],'좌전(左傳)' if '鄭伯克段' in path else None)
 assert book, path
 source=path if path.startswith('https://') else 'https://zh.wikisource.org/wiki/'+quote(path,safe='/')
 out.append(dict(number=n,fullReading=readings[n-1],nameFull=old['name_full'],bits=old['bits'],scene=scene,interpretation=interpretation,story=dict(title=title,genre=genre,book=book,passage=passage,source=source,body=story,connection=connection)))
assert [x['number'] for x in out]==list(range(1,65))
assert len({x['story']['title'] for x in out})==64
assert len(readings)==64
(base/'data/story-scenes.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
print('Generated 64 distinct classical story/scene studies.')
