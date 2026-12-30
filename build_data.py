import json,pathlib
p=pathlib.Path(__file__).parent/'data'
raw=json.loads((p/'raw.json').read_text())
lessons=[x.split('|') for x in (p/'lessons.tsv').read_text().splitlines()]
readings=(p/'readings.txt').read_text().splitlines()
commentaries=[x.split('|') for x in (p/'commentary.tsv').read_text().splitlines()]
assert len(commentaries)==64
contexts=(p/'context.txt').read_text().splitlines()
comparison=json.loads((p/'comparison.json').read_text())
by_id={c['id']:c for c in comparison}
assert len(contexts)==len(by_id)==64
assert len(raw)==len(lessons)==len(readings)==64
trig={'乾':('건','하늘','강건함'),'坤':('곤','땅','수용과 순응'),'震':('진','우레','움직임과 각성'),'巽':('손','바람','스며듦과 유연함'),'坎':('감','물','위험과 깊이'),'離':('리','불','밝음과 의지처'),'艮':('간','산','멈춤과 경계'),'兌':('태','못','기쁨과 교류')}
# Obvious transcription error in both electronic witnesses, checked against 周易正義 and its 小象.
raw[0]['yaoci'][1]['text']='九二：見龍在田，利見大人。'
# Standard form of the traditional characters; no forced conversion of other textual variants.
# Corrections identified by comparison with the older classical text.
raw[2]['yaoci'][3]['text']='六四：乘馬班如，求婚媾，往吉，無不利。'
raw[3]['guaci']=raw[3]['guaci'].replace('初噬告','初筮告')
raw[3]['tuan']=raw[3]['tuan'].replace('初噬告','初筮告')
raw[3]['yaoci'][2]['text']=raw[3]['yaoci'][2]['text'].replace('見金，夫不有躬','見金夫，不有躬')
raw[6]['xiang'][5]=raw[6]['xiang'][5].replace('弟子輿師','弟子輿尸')
raw[10]['yaoci'][0]['text']=raw[10]['yaoci'][0]['text'].replace('夤','彙')
raw[11]['yaoci'][0]['text']=raw[11]['yaoci'][0]['text'].replace('夤','彙')
raw[13]['xiang'][0]=raw[13]['xiang'][0].replace('竭惡','遏惡')
raw[17]['yaoci'][2]['text']=raw[17]['yaoci'][2]['text'].replace('小有晦','小有悔')
raw[23]['yaoci'][0]['text']='初九：不遠復，無祇悔，元吉。'
raw[25]['yaoci'][1]['text']='九二：輿說輹。'
raw[25]['yaoci'][2]['text']='九三：良馬逐，利艱貞，吉。日閑輿衛，利有攸往。'
raw[25]['xiang'][2]=raw[25]['xiang'][2].replace('輻','輹')
raw[32]['tuan']+='遯之時義大矣哉！'
raw[47]['yaoci'][2]['text']=raw[47]['yaoci'][2]['text'].replace('為我民惻','為我心惻')
raw[50]['xiang'][0]=raw[50]['xiang'][0].replace('修身','修省')
raw[54]['name']='豐'
raw[54]['name_full']='雷火豐'
raw[54]['guaci']=raw[54]['guaci'].replace('丰','豐')
raw[54]['tuan']=raw[54]['tuan'].replace('丰','豐').replace('人於人乎','於人乎')
for y in raw[54]['yaoci']: y['text']=y['text'].replace('丰','豐')
raw[54]['xiang']=[x.replace('丰','豐') for x in raw[54]['xiang']]
raw[62]['yaoci'][3]['text']='六四：繻有衣袽，終日戒。'

for r,l,reading in zip(raw,lessons,readings):
    assert int(l[0])==r['number']
    num,korean,theme,literal,story,lines,question,words,tags=l
    line_notes=lines.split(';')
    assert len(line_notes)==6,(num,len(line_notes))
    r.update(korean=korean,theme=theme,literal=literal,reading=reading,story=story,question=question,words=words.split(','),tags=tags.split(','),lineNotes=line_notes,editorial='자체 학습용 초벌 해설 · 원전 판본 대조 계속 필요')
    r['tuanNote'],r['xiangNote']=commentaries[r['number']-1]
    r['context']=contexts[r['number']-1]
    w=by_id[r['number']]
    r['comparison']=w['diffs']
    r['sourceUrl']='https://zh.wikisource.org/wiki/周易/'+w['name']
    r['upper']=trig[r['trigrams']['upper']]
    r['lower']=trig[r['trigrams']['lower']]
(p/'hexagrams.json').write_text(json.dumps(raw,ensure_ascii=False,separators=(',',':')))
print(len(raw),'hexagrams;',sum(len(r["yaoci"][:6]) for r in raw),'lines;',len(set(r["bits"] for r in raw)),'unique bits')
