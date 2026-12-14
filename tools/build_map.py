"""Generates the India destinations map data for the site: src/data/india-map.ts.

Boundary data: Natural Earth 1:10m admin-0 countries, India point-of-view edition
(ne_10m_admin_0_countries_ind.geojson, public domain), which follows India's
official boundaries (all of Jammu & Kashmir and Ladakh included).

Run:  python3 tools/build_map.py path/to/ne_10m_admin_0_countries_ind.geojson
Edit DESTINATIONS below to change pins or label sides; re-run to regenerate.
"""
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "data" / "india-map.ts"

LON0, LON1 = 67.6, 97.9          # map extent (degrees)
LAT0, LAT1 = 6.2, 37.6
W = 1000.0
EPS = 0.85                        # simplification tolerance (map units)
DOT_SIZE = 3.0                    # islands smaller than this (map units) are drawn as dots


def merc(lat):
    return math.log(math.tan(math.pi / 4 + math.radians(lat) / 2))


S = W / (math.radians(LON1) - math.radians(LON0))
H = (merc(LAT1) - merc(LAT0)) * S


def project(lon, lat):
    return ((math.radians(lon) - math.radians(LON0)) * S, (merc(LAT1) - merc(lat)) * S)


# region, id, list name, pin label, lat, lon, label side, blurb
# label side: right | left | top | bottom, optionally ":dy" to nudge a side label down by dy units (e.g. "right:9")
DESTINATIONS = [
    ("north", "kashmir", "Kashmir", "Kashmir", 34.08, 74.80, "left", "Shikaras on Dal Lake and chinar-gold autumns."),
    ("north", "ladakh", "Ladakh", "Ladakh", 34.15, 77.58, "right", "High passes and the impossible blues of Pangong."),
    ("north", "manali", "Manali", "Manali", 32.24, 77.19, "right", "Snow-dusted pines and Himalayan mornings."),
    ("north", "rishikesh", "Rishikesh", "Rishikesh", 30.09, 78.27, "right", "The Ganga, the ghats and the foothills."),
    ("north", "agra", "Agra", "Agra", 27.18, 78.04, "right", "Mughal grandeur along the Yamuna."),
    ("west", "jaipur", "Jaipur", "Jaipur", 26.91, 75.79, "left", "Pink-city palaces and royal courtyards."),
    ("west", "udaipur", "Udaipur", "Udaipur", 24.58, 73.71, "right", "Lake palaces made for grand celebrations."),
    ("west", "jaisalmer", "Jaisalmer", "Jaisalmer", 26.92, 70.91, "top", "A golden fort above golden dunes."),
    ("west", "kutch", "Rann of Kutch", "Kutch", 23.73, 69.86, "right", "An endless white desert under a full moon."),
    ("west", "goa", "Goa", "Goa", 15.49, 73.83, "left", "Sunset beaches and Portuguese chapels."),
    ("south", "hyderabad", "Hyderabad", "Hyderabad", 17.39, 78.49, "right", "Nizam-era palaces and old-city romance."),
    ("south", "hampi", "Hampi", "Hampi", 15.34, 76.46, "right", "Boulder landscapes and stone temples."),
    ("south", "coorg", "Coorg", "Coorg", 12.42, 75.74, "left", "Misty coffee estates in the Western Ghats."),
    ("south", "ooty", "Ooty", "Ooty", 11.41, 76.70, "right:9", "Nilgiri tea slopes and colonial charm."),
    ("south", "kerala", "Kerala Backwaters", "Kerala", 9.49, 76.33, "left", "Houseboats drifting through palm-lined waters."),
    ("south", "pondicherry", "Pondicherry", "Pondicherry", 11.94, 79.81, "right", "French Quarter streets in mustard and blue."),
    ("east", "kolkata", "Kolkata", "Kolkata", 22.57, 88.36, "right", "Colonial grandeur along the Hooghly."),
    ("east", "darjeeling", "Darjeeling", "Darjeeling", 27.04, 88.26, "right", "Tea gardens beneath Kanchenjunga."),
    ("east", "meghalaya", "Meghalaya", "Meghalaya", 25.57, 91.88, "right", "Living root bridges and cloud forests."),
    ("east", "andaman", "Andaman Islands", "Andaman", 11.97, 92.99, "right", "Turquoise water and white-sand beaches."),
]
HOME = ("bengaluru", "Bengaluru", 12.97, 77.59, "top")
REGIONS = {"north": "The North", "west": "The West", "south": "The South", "east": "East & the Islands"}
COLUMNS = {"left": ["north", "west"], "right": ["south", "east"]}
SEAS = [("Arabian Sea", 70.35, 17.6), ("Bay of Bengal", 86.9, 15.4)]
COMPASS = (70.2, 9.1)



def rdp(pts, eps):
    """Ramer–Douglas–Peucker, iterative."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]
        bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        norm = math.hypot(dx, dy)
        best, idx = -1.0, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            # closed rings start and end on the same point: fall back to point distance
            d = abs(dy * px - dx * py + bx * ay - by * ax) / norm if norm > 1e-9 else math.hypot(px - ax, py - ay)
            if d > best:
                best, idx = d, i
        if best > eps:
            keep[idx] = True
            stack += [(a, idx), (idx, b)]
    return [p for p, k in zip(pts, keep) if k]


def to_path(pts):
    return "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z"


def area(pts):
    return abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]))) / 2


def build_geometry(geo_path):
    data = json.loads(Path(geo_path).read_text())
    india = next(f for f in data["features"] if f["properties"].get("ADM0_A3") == "IND")
    geom = india["geometry"]
    polys = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
    rings = [[project(lon, lat) for lon, lat in poly[0]] for poly in polys]
    rings.sort(key=area, reverse=True)

    mainland = rdp(rings[0], EPS)
    isles, dots = [], []
    for pts in rings[1:]:
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]
        simple = rdp(pts, EPS)
        if max(max(xs) - min(xs), max(ys) - min(ys)) < DOT_SIZE or len(simple) < 4:
            cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
            if all(math.hypot(cx - x, cy - y) > 5 for x, y in dots):
                dots.append((cx, cy))
        else:
            isles.append(to_path(simple))

    grid = []
    for lon in range(70, 97, 5):
        x, _ = project(lon, 0)
        grid.append(f"M{x:.1f},0V{H:.1f}")
    for lat in range(10, 37, 5):
        _, y = project(0, lat)
        grid.append(f"M0,{y:.1f}H{W:.0f}")
    _, ty = project(0, 23.4367)
    cx, cy = project(*COMPASS)
    geometry = {
        "grid": "".join(grid),
        "tropic": {"y": round(ty, 1), "labelX": round(W - 4), "labelY": round(ty - 10)},
        "seas": [{"name": name, "x": round(project(lon, lat)[0]), "y": round(project(lon, lat)[1])} for name, lon, lat in SEAS],
        "compass": {"x": round(cx), "y": round(cy)},
        "mainland": to_path(mainland),
        "isles": "".join(isles),
        "islets": [[round(x, 1), round(y, 1)] for x, y in dots],
    }
    stats = f"mainland {len(rings[0])}→{len(mainland)} pts · {len(isles)} isles · {len(dots)} islets"
    return geometry, stats


def pct(lon, lat):
    x, y = project(lon, lat)
    return round(x / W * 100, 2), round(y / H * 100, 2)


def build_pins():
    pins = []
    ordered = sorted(DESTINATIONS, key=lambda d: -d[4])  # north → south, which is also the reveal order
    for i, (_, did, _, label, lat, lon, side, _) in enumerate(ordered):
        x, y = pct(lon, lat)
        side, _, dy = side.partition(":")
        pin = {"id": did, "label": label, "side": side, "x": x, "y": y, "delay": round(1.5 + i * 0.07, 2)}
        if dy:
            pin["ldy"] = int(dy)
        pins.append(pin)
    hid, hlabel, hlat, hlon, hside = HOME
    x, y = pct(hlon, hlat)
    home = {"id": hid, "label": hlabel, "side": hside, "x": x, "y": y, "delay": 1.2}
    return home, pins


def build_regions():
    regions = []
    for column, keys in COLUMNS.items():
        for region in keys:
            regions.append({
                "title": REGIONS[region],
                "column": column,
                "destinations": [{"id": did, "name": name, "blurb": blurb}
                                 for reg, did, name, _, _, _, _, blurb in DESTINATIONS if reg == region],
            })
    return regions


def to_ts(geometry, home, pins, regions):
    j = lambda v: json.dumps(v, ensure_ascii=False)
    g = geometry
    lines = [
        "// Generated by tools/build_map.py from Natural Earth (India point-of-view) boundaries.",
        "// Do not edit by hand: change DESTINATIONS in the script and re-run it.",
        "",
        'export type PinSide = "left" | "right" | "top" | "bottom";',
        "export type MapPin = { id: string; label: string; side: PinSide; x: number; y: number; delay: number; ldy?: number };",
        "export type Destination = { id: string; name: string; blurb: string };",
        'export type Region = { title: string; column: "left" | "right"; destinations: Destination[] };',
        "",
        f"export const MAP_VIEWBOX = {{ width: {W:.0f}, height: {H:.0f} }} as const;",
        "",
        "export const MAP_GEOMETRY = {",
        f"  grid: {j(g['grid'])},",
        f"  tropic: {{ y: {g['tropic']['y']:.1f}, labelX: {g['tropic']['labelX']}, labelY: {g['tropic']['labelY']} }},",
        f"  seas: {j(g['seas'])},",
        f"  compass: {{ x: {g['compass']['x']}, y: {g['compass']['y']} }},",
        f"  mainland: {j(g['mainland'])},",
        f"  isles: {j(g['isles'])},",
        f"  islets: {j(g['islets'])} as [number, number][],",
        "};",
        "",
        "/** Home studio pin. */",
        f"export const HOME_PIN: MapPin = {j(home)};",
        "",
        "/** Destination pins, north → south (that is also their reveal order). */",
        "export const PINS: MapPin[] = [",
        *[f"  {j(p)}," for p in pins],
        "];",
        "",
        "export const REGIONS: Region[] = [",
        *[f"  {j(r)}," for r in regions],
        "];",
        "",
    ]
    return "\n".join(lines)


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    geometry, stats = build_geometry(sys.argv[1])
    home, pins = build_pins()
    ts = to_ts(geometry, home, pins, build_regions())
    OUT.write_text(ts)
    print(f"map written to {OUT.relative_to(ROOT)} · viewBox 0 0 {W:.0f} {H:.0f} · {stats} · {len(ts) / 1024:.1f} KB")


if __name__ == "__main__":
    main()
