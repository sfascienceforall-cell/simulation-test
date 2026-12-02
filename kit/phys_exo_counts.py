"""Nombre d'exercices et de QCM par chapitre de la page d'exercices de physique BA1, lu sur la page elle-même.

La page publie window.SFA_CH (titre, nombre d'exercices, théorie oui/non) une fois ses fichiers chargés
(qcm-plus.js, examens-plus.js…). Ce script l'ouvre dans Chromium (Playwright) et écrit
universite/physique/exercices/compte.json, que lisent build_phys_meta.py et build_phys_home.py.

    python3 kit/phys_exo_counts.py           # relit la page et met compte.json à jour
    python3 kit/phys_exo_counts.py --check   # 0 si compte.json correspond à la page, 1 sinon (à lancer avant de publier)
"""
import json, os, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(R, 'universite', 'physique', 'exercices', 'index.html')
OUT = os.path.join(R, 'universite', 'physique', 'exercices', 'compte.json')

# chapitre du catalogue -> chapitre(s) de la page d'exercices (index 0 à 19 ; ces index sont les adresses #c=…, ils ne changent jamais)
EXOS = {'TR': [0], 'MA': [1], 'PR': [2], 'PH1': [3, 4], 'PH2': [5], 'QM': [6], 'PH3': [7], 'PH4': [8], 'OS': [], 'FL': [10],
        'TH': [18], 'PH5': [9], 'PH6': [13], 'PH7': [13], 'PH8': [11], 'PH9': [14], 'PH10': [14], 'PH11': [12], 'NU': [19]}
# chapitres d'exercices qui ne sont pas des chapitres du cours : les QCM de révision
REVISION = [15, 16, 17]


def lire_page():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        br = p.chromium.launch()
        pg = br.new_page()
        pg.goto('file://' + PAGE, wait_until='load')
        pg.wait_for_function('() => window.SFA_CH && window.SFA_CH.length > 0', timeout=15000)
        ch = pg.evaluate('() => window.SFA_CH')
        br.close()
    return [{'t': c['t'], 'n': c['n'], 'theo': bool(c['theo'])} for c in ch]


def lire_fichier():
    with open(OUT, encoding='utf-8') as f:
        return json.load(f)


if __name__ == '__main__':
    ch = lire_page()
    if '--check' in sys.argv:
        ok = os.path.exists(OUT) and lire_fichier() == ch
        print('compte.json à jour' if ok else 'compte.json périmé : lance python3 kit/phys_exo_counts.py puis build_phys_meta.py et build_phys_home.py')
        sys.exit(0 if ok else 1)
    with open(OUT, 'w', encoding='utf-8') as f:
        f.write('[\n' + ',\n'.join(json.dumps(c, ensure_ascii=False) for c in ch) + '\n]\n')
    print(len(ch), 'chapitres,', sum(c['n'] for c in ch), 'exercices et QCM')
