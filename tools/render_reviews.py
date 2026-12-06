"""Renderiza las reseñas de Google de data/reviews.json dentro de index.html.

Uso:
    python tools/render_reviews.py           # reescribe el bloque entre los marcadores REVIEWS:START / REVIEWS:END
    python tools/render_reviews.py --check   # solo verifica que el HTML coincide letra por letra con el JSON

El HTML queda estático (visible para Google y sin JavaScript); el JSON es la única fuente de verdad.
Para agregar una reseña: añádela a "reviews" en data/reviews.json (texto tal cual), actualiza
"averageRating" si cambió en Google (el total ya no se muestra) y vuelve a ejecutar este script.
"""
import html
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "reviews.json"
PAGE = ROOT / "index.html"
START = "<!-- REVIEWS:START -->"
END = "<!-- REVIEWS:END -->"


def esc(text):
    return html.escape(text, quote=False)


def initials(name):
    words = name.split()
    return (words[0][0] + (words[-1][0] if len(words) > 1 else "")).upper()


def card(review, extra):
    stars = "&#9733;" * int(review["rating"])
    cls = "testimonial-card review-card" + (" review-extra" if extra else "")
    return (
        f'                <div class="{cls}">\n'
        f'                    <div class="testimonial-stars" role="img" aria-label="{review["rating"]} de 5 estrellas">{stars}</div>\n'
        f'                    <p class="testimonial-text" lang="es">{esc(review["text"])}</p>\n'
        f'                    <div class="testimonial-author">\n'
        f'                        <div class="testimonial-avatar" aria-hidden="true">{esc(initials(review["name"]))}</div>\n'
        f'                        <div>\n'
        f'                            <div class="testimonial-name">{esc(review["name"])}</div>\n'
        f'                            <div class="testimonial-location" data-es="Rese&ntilde;a de Google" data-en="Rese&ntilde;a original de Google">Rese&ntilde;a de Google</div>\n'
        f'                        </div>\n'
        f'                    </div>\n'
        f'                </div>'
    )


def render(data):
    reviews = data["reviews"]
    featured = [r for r in reviews if r.get("featured")]
    others = [r for r in reviews if not r.get("featured")]
    total_texts = len(reviews)
    avg = data["averageRating"]
    avg_en = avg.replace(",", ".")
    # El número total de reseñas cambia cada semana y no se puede leer de Google sin API:
    # solo se muestra la calificación, y el enlace "Ver todas en Google" lleva al conteo actual.
    score_es = f"{avg} ★ en Google"
    score_en = f"{avg_en} ★ on Google"
    lines = [
        START,
        f'            <p class="reviews-score" data-es="{score_es}" data-en="{score_en}">{score_es}</p>',
        '            <div class="mobile-scroller testimonials-grid" id="reviewsGrid">',
        *[card(r, False) for r in featured],
        *[card(r, True) for r in others],
        "            </div>",
        '            <div class="reviews-actions">',
    ]
    if others:
        lines.append(
            f'                <button type="button" class="btn btn-secondary" id="reviewsToggle" aria-controls="reviewsGrid" aria-expanded="false" '
            f'data-es="Ver las {total_texts} rese&ntilde;as" data-en="See all {total_texts} reviews" '
            f'data-es-less="Ver menos rese&ntilde;as" data-en-less="Show fewer reviews">Ver las {total_texts} rese&ntilde;as</button>'
        )
    lines += [
        f'                <a href="{html.escape(data["placeUrl"])}" class="reviews-google-link" target="_blank" rel="noopener noreferrer" data-es="Ver todas en Google &rarr;" data-en="See them all on Google &rarr;">Ver todas en Google &rarr;</a>',
        "            </div>",
        "            " + END,
    ]
    return "\n".join(lines)


def check(page_html, data):
    block = page_html.split(START, 1)[1].split(END, 1)[0]
    texts = [html.unescape(t) for t in re.findall(r'<p class="testimonial-text" lang="es">(.*?)</p>', block, re.S)]
    names = [html.unescape(n) for n in re.findall(r'<div class="testimonial-name">(.*?)</div>', block, re.S)]
    expected = [r for r in data["reviews"] if r.get("featured")] + [r for r in data["reviews"] if not r.get("featured")]
    problems = []
    if len(texts) != len(expected):
        problems.append(f"HTML tiene {len(texts)} reseñas y el JSON {len(expected)}")
    for i, (r, t, n) in enumerate(zip(expected, texts, names), 1):
        if t != r["text"]:
            problems.append(f"#{i} texto distinto: {r['name']}")
        if n != r["name"]:
            problems.append(f"#{i} nombre distinto: {r['name']} != {n}")
    return problems


def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    page = PAGE.read_text(encoding="utf-8")
    if START not in page or END not in page:
        sys.exit("No encuentro los marcadores REVIEWS:START / REVIEWS:END en index.html")
    if "--check" not in sys.argv:
        before, rest = page.split(START, 1)
        _, after = rest.split(END, 1)
        page = before + render(data) + after
        PAGE.write_text(page, encoding="utf-8", newline="\n")
        print(f"index.html actualizado con {len(data['reviews'])} reseñas")
    problems = check(page, data)
    if problems:
        print("\n".join(problems))
        sys.exit(1)
    print(f"OK: las {len(data['reviews'])} reseñas del HTML coinciden letra por letra con data/reviews.json")


if __name__ == "__main__":
    main()
