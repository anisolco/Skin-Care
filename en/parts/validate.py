import esprima, sys, json

src = open('/workspace/releases/skin-guide-en-web/data.js', encoding='utf-8').read()
ast = esprima.parseScript(src)

def val(node):
    t = node.type
    if t == 'Literal':
        return node.value
    if t == 'ArrayExpression':
        return [val(e) for e in node.elements]
    if t == 'ObjectExpression':
        out = {}
        for p in node.properties:
            k = p.key.name if p.key.type == 'Identifier' else p.key.value
            out[k] = val(p.value)
        return out
    if t == 'UnaryExpression' and node.operator == '-':
        return -val(node.argument)
    if t == 'Identifier':
        return node.name
    if t in ('FunctionExpression', 'ArrowFunctionExpression'):
        return '<fn>'
    if t == 'TemplateLiteral':
        return ''
    return None

D = {}
for st in ast.body:
    if st.type == 'VariableDeclaration':
        for decl in st.declarations:
            if decl.id.type == 'Identifier':
                D[decl.id.name] = val(decl.init)
    if st.type == 'FunctionDeclaration':
        D[st.id.name] = '<fn>'

errs = []
RESULTS = D['RESULTS']; HOME = D['HOME']
ids = [r['id'] for r in RESULTS]
dups = sorted({i for i in ids if ids.count(i) > 1})
if dups: errs.append('duplicate result ids: %s' % dups)
print('RESULTS', len(ids), 'unique', len(set(ids)))
missing_home = [i for i in ids if i not in HOME]
if missing_home: errs.append('RESULTS without HOME: %s' % missing_home)
extra_home = [k for k in HOME if k not in ids]
if extra_home: errs.append('HOME keys with no result: %s' % extra_home)

FLOW = D['FLOW']
steps = FLOW['steps']
for opt in FLOW['steps']['q1']['options']:
    if opt.get('next') not in steps: errs.append('q1 option %s next missing %s' % (opt['id'], opt.get('next')))
    if opt.get('group') not in [g['id'] for g in FLOW['steps']['q1']['groups']]: errs.append('group missing for %s' % opt['id'])

def walk(step):
    for o in steps[step]['options']:
        r = o.get('result')
        if isinstance(r, str) and r not in ids: errs.append('step %s option %s result missing %s' % (step, o['id'], r))
        m = o.get('map')
        if m:
            for k, v in m['to'].items():
                if v not in ids: errs.append('map result missing %s' % v)
        if o.get('next'):
            if o['next'] not in steps: errs.append('step %sk next missing' % o['id'])
            walk(o['next'])
walk('q1')
print('flow steps', len(steps), 'q1 options', len(steps['q1']['options']))

SHOP = D['SHOP_LINKS']; shop_ids = [s['id'] for s in SHOP]
if len(shop_ids) != len(set(shop_ids)): errs.append('duplicate shop ids')
print('SHOP_LINKS', len(SHOP))
for r in RESULTS:
    for s in (r.get('shopIds') or []):
        if s not in shop_ids: errs.append('result %s shopId %s missing' % (r['id'], s))

ING = {}
for part in ['HYDRATION','BARRIER','BRIGHT','WRINKLE','EXFOL','SOOTHE','ANTIOX']:
    arr = D[part]
    for h in arr:
        if h.get('shop') and h['shop'] not in shop_ids:
            errs.append('%s %s shop missing %s' % (part, h['id'], h['shop']))
    ING[part] = [h['id'] for h in arr]
print('ingredient parts', {k: len(v) for k, v in ING.items()}, 'total', sum(len(v) for v in ING.values()))
for field, part in [('hydId','HYDRATION'),('barId','BARRIER'),('briId','BRIGHT'),('wrId','WRINKLE'),('exId','EXFOL'),('soId','SOOTHE'),('aoId','ANTIOX')]:
    for r in RESULTS:
        if r.get(field) and r[field] not in ING[part]:
            errs.append('result %s %s %s missing' % (r['id'], field, r[field]))

OINT = [o['id'] for o in D['OINTMENTS']]
for r in RESULTS:
    if r.get('oint') and r['oint'] not in OINT: errs.append('result %s oint %s missing' % (r['id'], r['oint']))
for p in D['PRODUCTS']:
    if p['id'] not in OINT and p['id'] not in ['acne-patch','panthenol','cica','ceramide','bha-toner','aha-toner','pha-toner','niacinamide-serum','retinol','vitc','oat','aloe','ha-serum']:
        pass

CARE = [c['id'] for c in D['CARE']]
care_covered = set()
for s in SHOP:
    for c in (s.get('care') or []): care_covered.add(c)
print('CARE ids without a link:', [c for c in CARE if c not in care_covered])

print('\nERRORS:', len(errs))
for e in errs: print(' -', e)
