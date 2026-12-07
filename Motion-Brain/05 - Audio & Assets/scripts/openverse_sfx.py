#!/usr/bin/env python3
"""Cherche des sons sur Openverse et les télécharge avec un fichier de crédits.

Stdlib uniquement (Python 3.9+). Exemples :
  python3 openverse_sfx.py whoosh                      # 5 SFX CC0 < 30 s
  python3 openverse_sfx.py "door slam" -n 10 -o sfx/door
  python3 openverse_sfx.py impact --license cc0,pdm --dry-run
  python3 openverse_sfx.py riser --license-type commercial,modification   # inclut CC BY : attribution obligatoire

  python3 openverse_sfx.py whoosh --max-seconds 3       # filtre de durée côté client

Limites anonymes vérifiées (déc. 2026) : page_size <= 20, profondeur <= 240 résultats,
100 requêtes/min et 1000/jour PAR IP (une IP partagée, cloud ou NAT, peut déjà être à sec).
Le script fait 1 requête de recherche par page de 20.
Jeton optionnel : variable d'environnement OPENVERSE_TOKEN (envoyée en "Authorization: Bearer").
L'API n'a pas de paramètre de durée exacte (seulement length=shortest|short|medium|long) :
--max-seconds filtre donc après coup sur le champ duration (millisecondes).
"""
import argparse, json, os, re, sys, time, urllib.parse, urllib.request, urllib.error

API = "https://api.openverse.org/v1/audio/"
UA = "motion-sfx-fetcher/1.0"


def get_json(url, tries=3):
    for i in range(tries):
        headers = {"User-Agent": UA, "Accept": "application/json"}
        if os.environ.get("OPENVERSE_TOKEN"):
            headers["Authorization"] = "Bearer " + os.environ["OPENVERSE_TOKEN"]
        req = urllib.request.Request(url, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")[:200]
            wait = int(e.headers.get("Retry-After") or 0)
            if e.code == 429 and wait <= 120 and i < tries - 1:
                print(f"429, nouvel essai dans {wait or 5} s", file=sys.stderr)
                time.sleep(wait or 5)
                continue
            if e.code == 429:
                sys.exit(f"Openverse HTTP 429 (quota de cette IP épuisé, réessayer dans {wait} s ou utiliser OPENVERSE_TOKEN) : {body}")
            sys.exit(f"Openverse HTTP {e.code}: {body}")
        except urllib.error.URLError as e:
            sys.exit(f"Openverse injoignable : {e.reason}")


def search(q, n, license_, license_type, length, source, max_ms=0):
    params = {"q": q, "page_size": min(20, n), "mature": "false"}
    if license_type:
        params["license_type"] = license_type
    elif license_:
        params["license"] = license_
    if length:
        params["length"] = length
    if source:
        params["source"] = source
    out, page = [], 1
    while len(out) < n:
        params["page"] = page
        d = get_json(API + "?" + urllib.parse.urlencode(params))
        out += [r for r in d.get("results", []) if not max_ms or (r.get("duration") or 0) <= max_ms]
        if page >= d.get("page_count", 0) or page * params["page_size"] >= 240:
            break
        page += 1
    return out[:n]


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", (s or "son").lower()).strip("-")[:50] or "son"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("query")
    ap.add_argument("-n", type=int, default=5, help="nombre de sons (défaut 5)")
    ap.add_argument("-o", "--out", default="sfx", help="dossier de sortie (défaut ./sfx)")
    ap.add_argument("--license", default="cc0", help="licences, ex. cc0,pdm (défaut cc0)")
    ap.add_argument("--license-type", default="", help="commercial,modification (remplace --license)")
    ap.add_argument("--length", default="shortest", help="shortest(<30 s),short,medium,long ; '' = tout")
    ap.add_argument("--source", default="", help="ex. freesound, wikimedia_audio, jamendo")
    ap.add_argument("--max-seconds", type=float, default=0, help="écarte les sons plus longs (0 = pas de filtre)")
    ap.add_argument("--dry-run", action="store_true", help="liste et écrit les crédits sans télécharger")
    ap.add_argument("--from-json", help="(test) lire une réponse API sauvegardée au lieu d'appeler l'API")
    a = ap.parse_args()

    if a.from_json:
        max_ms = a.max_seconds * 1000
        results = [r for r in json.load(open(a.from_json, encoding="utf-8"))["results"]
                   if not max_ms or (r.get("duration") or 0) <= max_ms][: a.n]
    else:
        results = search(a.query, a.n, a.license, a.license_type, a.length, a.source, a.max_seconds * 1000)
    if not results:
        sys.exit("Aucun résultat (astuce : ne pas filtrer category=sound_effect, Freesound n'a pas de catégorie).")

    os.makedirs(a.out, exist_ok=True)
    credits = []
    for i, r in enumerate(results, 1):
        ext = (r.get("filetype") or os.path.splitext(urllib.parse.urlparse(r["url"]).path)[1].lstrip(".") or "mp3")
        name = f"{i:02d}-{slug(r.get('title'))}.{ext}"
        status = "non téléchargé (dry-run)"
        if not a.dry_run:
            try:
                req = urllib.request.Request(r["url"], headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=60) as resp, open(os.path.join(a.out, name), "wb") as f:
                    f.write(resp.read())
                status = "ok"
            except Exception as e:  # lien mort, hôte bloqué…
                status = f"échec : {e}"
                if os.path.exists(os.path.join(a.out, name)):
                    os.remove(os.path.join(a.out, name))
        dur = r.get("duration")
        print(f"{name:45s} {r['license']:6s} {dur/1000 if dur else '?':>6} s  {r['source']:10s} {status}")
        credits.append({
            "file": name, "status": status, "title": r.get("title"), "creator": r.get("creator"),
            "license": f"{r['license']} {r.get('license_version') or ''}".strip(),
            "license_url": r.get("license_url"), "source": r.get("source"),
            "page": r.get("foreign_landing_url"), "file_url": r.get("url"),
            "duration_ms": dur, "openverse_id": r.get("id"), "attribution": r.get("attribution"),
        })

    with open(os.path.join(a.out, "credits.json"), "w", encoding="utf-8") as f:
        json.dump(credits, f, ensure_ascii=False, indent=2)
    with open(os.path.join(a.out, "CREDITS.md"), "w", encoding="utf-8") as f:
        f.write(f"# Crédits SFX — recherche Openverse « {a.query} »\n\n")
        for c in credits:
            f.write(f"- **{c['file']}** — {c['attribution']} Source : {c['page']} ({c['status']})\n")
    print(f"\n{len(credits)} entrées -> {a.out}/CREDITS.md et credits.json")


if __name__ == "__main__":
    main()
