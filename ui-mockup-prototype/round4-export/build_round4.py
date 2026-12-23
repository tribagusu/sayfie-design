from pathlib import Path
import re

brand = Path(__file__).parent / 'docs' / 'brand'

icon_centres = [(370-28.88124637887308, 376-20.441957039452724), (594.4-28.88124637887308, 328.3-20.441957039452724)]
# D1 positions on the approved board, in each asset's original viewBox.
symbol_centres = [(190.2940764,196.5685207),(276.4940764,178.2685207)]
horizontal_centres = [(33.5062,34.5746),(48.6062,31.3746)]
# Same symbol geometry, scaled into the stacked mark (512 -> 121.04) and placed at x=77.03.
stack_scale = 121.04 / 512
stacked_centres = [(77.03+x*stack_scale,y*stack_scale) for x,y in symbol_centres]

# Step 1: preserve every existing symbol and lockup before touching the originals.
for folder in ('symbol','lockup'):
    for path in sorted((brand/folder).glob('*.svg')):
        assert not path.stem.endswith('-small')
        text = path.read_text()
        small = re.sub(r'(<title>)(.*?)(</title>)', lambda m: m[1]+m[2]+', small'+m[3], text, count=1)
        assert small != text
        path.with_name(path.stem+'-small.svg').write_text(small)


def circles(centres, radius, colour):
    return ''.join(f'<circle cx="{x:.4f}" cy="{y:.4f}" r="{radius:.4f}" fill="{colour}"/>' for x,y in centres)


def add_shine(path, centres, radius, colour):
    text = path.read_text()
    assert '</svg>' in text
    path.write_text(text.replace('</svg>', circles(centres,radius,colour) + '</svg>', 1))


def add_knockout(path, centres, radius):
    name = path.name
    if 'saffron' in name:
        background = '#f0b449'
    elif 'white-on-ink' in name or name == 'sayfie-symbol-white.svg':
        background = '#1a1300'
    else:
        background = '#ffffff'
    add_shine(path, centres, radius, background)

for appearance, colour in [('default','#ffffff'),('dark','#ffffff'),('tinted','#000000')]:
    add_shine(brand/f'icon/sayfie-icon-{appearance}.svg',icon_centres,30.6,colour)
    path = brand/f'icon/layers/sayfie-icon-{appearance}-layer-4-shine.svg'
    path.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><title>Layer 4, shine, {appearance}</title>{circles(icon_centres,30.6,colour)}</svg>')

(brand/'icon/sayfie.icon/Assets/sayfie-icon-layer-shine.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024"><title>Sayfie icon layer, shine</title>{circles(icon_centres,30.6,"#ffffff")}</svg>')

add_shine(brand/'symbol/sayfie-symbol.svg',symbol_centres,11.87,'#ffffff')
for name in ('sayfie-symbol-ink.svg','sayfie-symbol-white.svg'):
    add_knockout(brand/'symbol'/name,symbol_centres,11.87)

for path in sorted((brand/'lockup').glob('*.svg')):
    if path.stem.endswith('-small'):
        continue
    if 'horizontal' in path.name:
        centres, radius = horizontal_centres, 2.06
    else:
        centres, radius = stacked_centres, 11.87*stack_scale
    if 'saffron.svg' in path.name:
        add_knockout(path,centres,radius)
    elif '-mono-' in path.name:
        add_knockout(path,centres,radius)
    else:
        add_shine(path,centres,radius,'#ffffff')

print('Staged D1 SVGs in',brand)
print('Stacked centers:',stacked_centres,'radius:',11.87*stack_scale)
