"""Sayfie app icon, background experiment: plain (final) vs system gradient vs spotlight.
Works on copies of docs/brand/icon/sayfie.icon in the Pencil folder; never writes to the repo."""
import copy, json, os, shutil, subprocess

FINAL = '/Users/tama/code/vlodio/docs/brand/icon/sayfie.icon'
OUT = '/Users/tama/.pencil/documents/2cc0fee0-5c75-4d2a-a862-1a2bc6efc855/sayfie-logo/bg-experiment'
ICTOOL = '/Applications/Xcode.app/Contents/Applications/Icon Composer.app/Contents/Executables/ictool'
RENDITIONS = ['Default', 'Dark', 'TintedLight', 'TintedDark']
SIZES = [60, 40, 29]

# Spotlight: one soft circle behind the face, a little lighter than the tile. Only palette colours at partial
# opacity: white over saffron (default and tinted), saffron over the near-black (dark). No hard edge, no pattern.
SPOT_C = (512, 492)   # just above centre, behind the face's optical centre
SPOT_R = 440
SPOT_STOPS = [(0.0, 0.34), (0.45, 0.20), (0.75, 0.07), (1.0, 0.0)]


def spot_svg(colour, gain=1.0):
    stops = ''.join(f'<stop offset="{o}" stop-color="{colour}" stop-opacity="{a * gain:.3f}"/>' for o, a in SPOT_STOPS)
    return ('<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">'
            '<title>Sayfie icon spotlight</title>'
            f'<defs><radialGradient id="s" cx="{SPOT_C[0]}" cy="{SPOT_C[1]}" r="{SPOT_R}" gradientUnits="userSpaceOnUse">{stops}</radialGradient></defs>'
            f'<circle cx="{SPOT_C[0]}" cy="{SPOT_C[1]}" r="{SPOT_R}" fill="url(#s)"/></svg>')


def make(variant):
    dst = f'{OUT}/sayfie-{variant}.icon'
    if os.path.isdir(dst): shutil.rmtree(dst)
    shutil.copytree(FINAL, dst)
    doc = json.load(open(f'{dst}/icon.json'))
    if variant == 'gradient':
        # Icon Composer's own automatic gradient on the same base colour per appearance; nothing baked into artwork
        doc['fill'] = {'automatic-gradient': doc['fill']['solid']}
        for s in doc['fill-specializations']:
            s['value'] = {'automatic-gradient': s['value']['solid']}
    elif variant == 'spotlight':
        # Two layers in one background group, one shown per appearance. Measured in ictool: a single image cannot do it.
        # White (normal blend) lifts the saffron tile, but in dark Icon Composer recolours it into a solid disc;
        # saffron with plus-lighter glows in dark and tinted but changes the saffron tile by exactly 0. Swapping the
        # image per appearance is not honoured, and a layer fill override drops the gradient's softness.
        open(f'{dst}/Assets/sayfie-icon-spotlight-white.svg', 'w').write(spot_svg('#ffffff', 1.0))
        open(f'{dst}/Assets/sayfie-icon-spotlight-saffron.svg', 'w').write(spot_svg('#f0b449', 2.6))
        layers = [
            {'image-name': 'sayfie-icon-spotlight-white.svg', 'name': 'Spotlight, default', 'glass': False,
             'hidden-specializations': [{'value': False}, {'appearance': 'dark', 'value': True}, {'appearance': 'tinted', 'value': True}]},
            {'image-name': 'sayfie-icon-spotlight-saffron.svg', 'name': 'Spotlight, dark and tinted', 'glass': False, 'blend-mode': 'plus-lighter',
             'hidden-specializations': [{'value': True}, {'appearance': 'dark', 'value': False}, {'appearance': 'tinted', 'value': False}],
             'opacity-specializations': [{'value': 1.0}, {'appearance': 'dark', 'value': 0.35}]}]
        doc['groups'].append({'name': 'Spotlight (background)', 'layers': layers, 'shadow': {'kind': 'none', 'opacity': 0.5},
                              'translucency': {'enabled': False, 'value': 0.5}, 'specular': False})
    json.dump(doc, open(f'{dst}/icon.json', 'w'), indent=2)
    return dst


def render(doc, variant):
    os.makedirs(f'{OUT}/renders', exist_ok=True)
    for r in RENDITIONS:
        jobs = [(1024, 1, f'{variant}-{r.lower()}-1024.png')] + [(pt, 3, f'{variant}-{r.lower()}-{pt}pt@3x.png') for pt in SIZES]
        for w, sc, name in jobs:
            subprocess.run([ICTOOL, doc, '--export-image', '--output-file', f'{OUT}/renders/{name}', '--platform', 'iOS',
                            '--rendition', r, '--width', str(w), '--height', str(w), '--scale', str(sc)], check=True, capture_output=True)


VARIANTS = ['plain', 'gradient', 'spotlight']
if __name__ == '__main__':
    for v in VARIANTS:
        render(make(v), v)
    print(sorted(os.listdir(f'{OUT}/renders'))[:6], len(os.listdir(f'{OUT}/renders')), 'renders')
