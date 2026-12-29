"""Renderiza las reseñas de Google de data/reviews.json dentro de index.html.

Uso:
    python tools/render_reviews.py           # reescribe el bloque entre los marcadores REVIEWS:START / REVIEWS:END
    python tools/render_reviews.py --check   # solo verifica que el HTML coincide letra por letra con el JSON

El HTML queda estático (visible para Google y sin JavaScript); el JSON es la única fuente de verdad.
Para agregar una reseña: añádela a "reviews" en data/reviews.json (texto tal cual), actualiza
"averageRating" si cambió en Google (el total ya no se muestra) y vuelve a ejecutar este script.

En la página las reseñas van en una sola fila que se mueve sola y se detiene con el cursor
(el JS de index.html la duplica para el loop). Cada tarjeta es un enlace a Google: a la reseña
exacta si la reseña tiene "url" (enlace "Compartir reseña" de Google Maps) o, si no, al perfil.

Una reseña con "hidden": true se queda en el JSON pero no se muestra en la página.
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


def card(review, place_url):
    stars = "&#9733;" * int(review["rating"])
    url = html.escape(review.get("url") or place_url)
    label = html.escape(f"Leer la reseña de {review['name']} en Google")
    return (
        f'                <a class="testimonial-card review-card" href="{url}" target="_blank" rel="noopener noreferrer" aria-label="{label}">\n'
        f'                    <div class="testimonial-stars" role="img" aria-label="{review["rating"]} de 5 estrellas">{stars}</div>\n'
        f'                    <p class="testimonial-text" lang="es">{esc(review["text"])}</p>\n'
        f'                    <div class="testimonial-author">\n'
        f'                        <div class="testimonial-avatar" aria-hidden="true">{esc(initials(review["name"]))}</div>\n'
        f'                        <div>\n'
        f'                            <div class="testimonial-name">{esc(review["name"])}</div>\n'
        f'                            <div class="testimonial-location" data-es="Ver en Google &#8599;" data-en="See it on Google &#8599;">Ver en Google &#8599;</div>\n'
        f'                        </div>\n'
        f'                    </div>\n'
        f'                </a>'
    )


def shown(data):
    """Reseñas que se muestran, en orden: primero las destacadas. Las marcadas con "hidden" no salen."""
    reviews = [r for r in data["reviews"] if not r.get("hidden")]
    return [r for r in reviews if r.get("featured")] + [r for r in reviews if not r.get("featured")]


def render(data):
    avg = data["averageRating"]
    avg_en = avg.replace(",", ".")
    # El número total de reseñas cambia cada semana y no se puede leer de Google sin API:
    # solo se muestra la calificación, y el enlace "Ver todas en Google" lleva al conteo actual.
    score_es = f"{avg} ★ en Google"
    score_en = f"{avg_en} ★ on Google"
    lines = [
        START,
        f'            <p class="reviews-score" data-es="{score_es}" data-en="{score_en}">{score_es}</p>',
        '            <div class="reviews-marquee" id="reviewsMarquee">',
        '                <div class="reviews-track" id="reviewsGrid">',
        *[card(r, data["placeUrl"]) for r in shown(data)],
        "                </div>",
        "            </div>",
        '            <div class="reviews-actions">',
    ]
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
    expected = shown(data)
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
        print(f"index.html actualizado con {len(shown(data))} reseñas")
    problems = check(page, data)
    if problems:
        print("\n".join(problems))
        sys.exit(1)
    print(f"OK: las {len(shown(data))} reseñas del HTML coinciden letra por letra con data/reviews.json")


if __name__ == "__main__":
    main()
