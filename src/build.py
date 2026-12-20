import json, re, unicodedata, os
SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)

d = json.load(open(os.path.join(SRC, 'contenuti.json')))

BREVE = {'etichetta-nomenclatura': 'Etichetta', 'sicurezza': 'Sicurezza', 'movimenti-fondamentali': 'Movimenti',
         'postura-in-piedi': 'In piedi', 'proiezioni': 'Proiezioni', 'posizioni': 'Posizioni',
         'guardia-chiusa': 'Guardia chiusa', 'passaggi': 'Passaggi', 'sweep': 'Sweep', 'fughe': 'Fughe',
         'sottomissioni': 'Sottomissioni'}

# posa + frecce [x1,y1,cx,cy,x2,y2] + prese [x,y] + pressione [x,y]
GC_NECK, GC_ELB = [198, 76], [186, 112]
P = {
 'etiquette': dict(posa='saluto'), 'gi-nogi': dict(posa='saluto'),
 'tap': dict(posa='americana', press=[[84, 150]]), 'injury-prevention': dict(posa='saluto'),
 'shrimp': dict(posa='gamberetto', frecce=[[168, 138, 196, 112, 228, 122]]),
 'bridge': dict(posa='ponte', frecce=[[150, 104, 128, 66, 96, 50]]),
 'technical-standup': dict(posa='alzata_tecnica', frecce=[[104, 160, 96, 132, 120, 116]]),
 'ukemi-back': dict(posa='caduta'),
 'ukemi-side': dict(posa='caduta'),
 'forward-roll': dict(posa='caduta'),
 'sprawl': dict(posa='doppia_gamba', swap=True),
 'stance': dict(posa='solo_piedi'),
 'grips-basic': dict(posa='piedi', prese=[[150, 84], [146, 98]]),
 'kuzushi': dict(posa='piedi', prese=[[150, 84]], frecce=[[214, 34, 190, 20, 164, 30]]),
 'double-leg': dict(posa='doppia_gamba', frecce=[[150, 96, 180, 70, 230, 76]]),
 'osoto-gari': dict(posa='osoto', frecce=[[230, 120, 250, 146, 232, 166]]),
 'pull-guard': dict(posa='tirare_guardia', prese=[[176, 82]], frecce=[[230, 40, 200, 24, 170, 40]]),
 'ibjjf-points': dict(posa='monta'),
 'closed-guard': dict(posa='guardia_chiusa', prese=[[236, 125]]),
 'half-guard': dict(posa='mezza_guardia'),
 'side-control': dict(posa='cento_chili'),
 'mount': dict(posa='monta'),
 'back-control': dict(posa='schiena'),
 'knee-on-belly': dict(posa='ginocchio_pancia', prese=[[100, 138]]),
 'north-south': dict(posa='nord_sud'),
 'closed-guard-posture-top': dict(posa='guardia_sopra'),
 'closed-guard-bottom-control': dict(posa='guardia_chiusa', prese=[[150, 122], [160, 134]], frecce=[[214, 44, 190, 30, 172, 46]]),
 'closed-guard-open-kneeling': dict(posa='guardia_sopra', frecce=[[248, 150, 268, 126, 262, 100]]),
 'closed-guard-open-standing': dict(posa='guardia_in_piedi', frecce=[[236, 120, 254, 90, 236, 60]]),
 'toreando': dict(posa='passaggio', prese=[[182, 108]], frecce=[[176, 96, 196, 60, 236, 72]]),
 'knee-slice': dict(posa='knee_slice', frecce=[[184, 142, 160, 166, 132, 166]]),
 'hip-bump-sweep': dict(posa='guardia_chiusa', frecce=[[216, 56, 246, 34, 270, 66]]),
 'scissor-sweep': dict(posa='forbice', frecce=[[168, 50, 134, 26, 106, 52]]),
 'flower-sweep': dict(posa='guardia_chiusa', prese=[[160, 134]], frecce=[[194, 54, 160, 28, 124, 52]]),
 'upa-escape': dict(posa='ponte', frecce=[[90, 46, 52, 40, 34, 82]]),
 'elbow-knee-escape': dict(posa='monta_sotto', frecce=[[206, 126, 186, 104, 166, 124]]),
 'side-control-escape': dict(posa='cento_chili_sotto', frecce=[[168, 168, 200, 186, 234, 170]]),
 'back-escape': dict(posa='schiena', swap=True, frecce=[[200, 56, 230, 40, 250, 64]]),
 'americana': dict(posa='americana', prese=[[96, 104]], press=[[84, 152]]),
 'kimura': dict(posa='guardia_chiusa', prese=[[160, 134]], press=[[204, 86]]),
 'armbar-guard': dict(posa='guardia_chiusa', press=[GC_ELB]),
 'armbar-mount': dict(posa='monta', press=[[92, 136]]),
 'triangle': dict(posa='guardia_chiusa', press=[GC_NECK]),
 'rear-naked-choke': dict(posa='schiena', press=[[198, 92]]),
 'cross-collar-choke': dict(posa='guardia_chiusa', prese=[[150, 122]], press=[GC_NECK]),
}

def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

tec, moduli = {}, []
for m in d['moduli']:
    moduli.append({'id': m['id'], 'titolo': m['titolo'], 'breve': BREVE.get(m['id'], m['titolo']),
                   'tecniche': [t['id'] for t in m['tecniche']],
                   'video': [{'url': v['url'], 'titolo': v.get('titolo', ''), 'canale': v.get('canale', '')} for v in m.get('video_modulo') or [] if v.get('verificato')]})
    for t in m['tecniche']:
        p = P.get(t['id'], dict(posa='saluto'))
        q = [x for x in [t.get('youtube_query_it'), t.get('youtube_query')] if x]
        tec[t['id']] = {
            'id': t['id'], 'nome': t['nome'], 'alt': t.get('nomi_alternativi') or [],
            'cat': m['id'], 'catTitolo': BREVE.get(m['id'], m['titolo']), 'livello': int(t.get('livello') or 1),
            'obiettivo': t.get('obiettivo') or '', 'passi': t.get('passaggi') or [],
            'dettagli': t.get('dettagli_chiave') or [], 'errori': t.get('errori_comuni') or [],
            'sicurezza': t.get('sicurezza') or '', 'collegate': [c for c in (t.get('collegamenti') or [])],
            'video': [{'url': v['url'], 'titolo': v.get('titolo', ''), 'canale': v.get('canale', '')}
                      for v in t.get('video') or [] if v.get('verificato') and re.match(r'^https://(www\.)?youtube\.com/watch\?v=[\w-]{11}$', v['url'])],
            'query': q, 'illus': t.get('illustrazione') or '',
            'posa': p['posa'], 'swap': p.get('swap', False), 'frecce': p.get('frecce', []),
            'prese': p.get('prese', []), 'pressione': p.get('press', []),
        }

# glossario: collega i termini alle tecniche che li nominano
hay = {i: ' ' + norm(' '.join([t['nome']] + t['alt'])) + ' ' for i, t in tec.items()}
gl = []
for g in d['glossario']:
    vari = [norm(x) for x in re.split(r'[/,()]', g['termine']) if len(norm(x)) >= 4]
    links = [i for i, h in hay.items() if any(' ' + v + ' ' in h for v in vari)][:6]
    gl.append({'termine': g['termine'], 'lingua': g.get('lingua', ''), 'significato': g['significato'], 'tecniche': links})

per = []
for w in d['percorso']:
    f = w['focus']
    tit, _, note = f.partition(':')
    per.append({'settimana': w['settimana'], 'focus': tit.strip(), 'note': note.strip(),
                'tecniche': [i for i in w['tecniche'] if i in tec]})

missing = [i for w in d['percorso'] for i in w['tecniche'] if i not in tec]
broken = [(i, c) for i, t in tec.items() for c in t['collegate'] if c not in tec]
print('tecniche', len(tec), 'video', sum(len(t['video']) for t in tec.values()), 'glossario', len(gl),
      'link glossario', sum(bool(g['tecniche']) for g in gl), 'missing', missing, 'broken', broken[:10])
nopose = [i for i in tec if i not in P]; print('senza posa', nopose)

DATA = {'moduli': moduli, 'tecniche': tec, 'glossario': gl, 'percorso': per, 'ripasso': d.get('come_ripassare', [])}
html = open(os.path.join(SRC, 'template.html')).read()
poses = open(os.path.join(SRC, 'poses.js')).read().replace("if(typeof module!=='undefined') module.exports={POSES,poseSVG};", '')
data = json.dumps(DATA, ensure_ascii=False).replace('</', '<\\/')
html = html.replace('/*POSES*/', poses).replace('/*DATA*/', data)
import hashlib, os
open(os.path.join(ROOT, 'index.html'), 'w').write(html)
ver = hashlib.sha1(html.encode()).hexdigest()[:8]
sw = open(os.path.join(SRC, 'sw_template.js')).read().replace('__VERSION__', ver)
open(os.path.join(ROOT, 'sw.js'), 'w').write(sw)
print('sw version', ver)
print('ok', len(html))
