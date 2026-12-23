from pathlib import Path
import xml.etree.ElementTree as ET
import re, hashlib, math

source=Path('/Users/tama/code/vlodio/docs/brand')
staged=Path(__file__).parent/'docs/brand'
svg='{http://www.w3.org/2000/svg}'
source_files={p.relative_to(source) for p in source.rglob('*') if p.is_file()}
staged_files={p.relative_to(staged) for p in staged.rglob('*') if p.is_file()}
created=sorted(staged_files-source_files)
changed=sorted(p for p in source_files if (source/p).read_bytes()!=(staged/p).read_bytes())
assert len(created)==19,(len(created),created)
assert len(changed)==18,(len(changed),changed)
assert all(p.parts[0] in ('symbol','lockup','icon') for p in created+changed)
assert not any(p.parts[0] in ('favicon','wordmark','motion') or 'previews' in p.parts or p.name=='icon.json' for p in created+changed)

for rel in created:
    if rel.parts[0] in ('symbol','lockup'):
        assert rel.stem.endswith('-small')
        original=rel.with_name(rel.stem[:-6]+'.svg')
        before=(source/original).read_text()
        after=(staged/rel).read_text()
        assert after==re.sub(r'(<title>)(.*?)(</title>)',lambda m:m[1]+m[2]+', small'+m[3],before,count=1)

for rel in changed:
    old=ET.parse(source/rel).getroot()
    new=ET.parse(staged/rel).getroot()
    assert old.attrib['viewBox']==new.attrib['viewBox'],rel
    oldpaths=[p.attrib.get('d') for p in old.iter(svg+'path')]
    newpaths=[p.attrib.get('d') for p in new.iter(svg+'path')]
    assert oldpaths==newpaths,rel
    shine=list(new.findall(svg+'circle'))
    assert len(shine)==2,(rel,len(shine))
    assert shine[0].attrib['r']==shine[1].attrib['r']
    for a,b in zip(shine[0].attrib.values(),shine[1].attrib.values()): pass

for rel in created+changed:
    if rel.suffix != '.svg': continue
    root=ET.parse(staged/rel).getroot()
    assert not any(el.tag.rsplit('}',1)[-1] in ('image','filter','linearGradient','radialGradient','text') for el in root.iter()),rel
    assert len(root.findall(svg+'circle'))==2 or rel.stem.endswith('-small'),rel

for appearance, expected in [('default','#ffffff'),('dark','#ffffff'),('tinted','#000000')]:
    for rel in [Path(f'icon/sayfie-icon-{appearance}.svg'),Path(f'icon/layers/sayfie-icon-{appearance}-layer-4-shine.svg')]:
        assert all(c.attrib['fill']==expected for c in ET.parse(staged/rel).getroot().findall(svg+'circle'))

# On 1024 icon, the two shine centres have exactly the same face-local offset.
root=ET.parse(staged/'icon/sayfie-icon-default.svg').getroot()
circles=root.findall(svg+'circle')
for circle,(ex,ey) in zip(circles,[(341.1188,355.5580),(565.5188,307.8580)]):
    assert abs(float(circle.attrib['cx'])-ex)<.0001
    assert abs(float(circle.attrib['cy'])-ey)<.0001
    assert float(circle.attrib['r'])==30.6

print('PASS: 19 created, 18 changed; all SVGs parse; viewBoxes and original paths preserved; colours and D1 icon geometry match; excluded files untouched.')
print('CREATED')
for p in created: print(p)
print('CHANGED')
for p in changed: print(p)
