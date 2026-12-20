#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
SA Locations — Standalone 11-oriole-style Location Presentation Generator
=========================================================================
Turns any local folder of scouting photos into a zero-framework, static,
Vercel-ready presentation matching https://11-oriole.vercel.app/.

Usage:
  python scripts/generate_location_presentation.py \
    --input "C:\\path\\to\\photos" \
    --output "C:\\path\\to\\output-site" \
    --title "11 Oriole Lake Michelle" \
    --location "Western Cape, South Africa" \
    [--ref "SAL-ORI-01"] \
    [--manifest captions.json] \
    [--storage-key "sal-oriole"]

Optional manifest JSON format (array or object keyed by filename):
  [
    { "file": "01-pool.jpg", "caption": "House and swimming pool", "category": "Exterior" },
    { "file": "02-lounge.jpg", "caption": "Open-plan lounge", "category": "Living areas" }
  ]

Always applies ImageOps.exif_transpose() on ingestion (per GEMINI.md Rule 1)
to prevent upside-down or rotated mobile JPEGs.
Outputs:
  index.html, style.css, gallery.js, 0.jpg..N.jpg (max 2200px), s0.jpg..sN.jpg (max 900px)
"""

from __future__ import annotations

import argparse
import html
import json
import re
from pathlib import Path
from typing import Dict, List, Tuple

from PIL import Image, ImageOps

SUPPORTED_EXTS = {".jpg", ".jpeg", ".png", ".webp"}
DEFAULT_CATEGORIES = ["Exterior", "Living areas", "Kitchen", "Bedrooms", "Bathrooms", "Technical"]

CATEGORY_KEYWORDS: List[Tuple[str, List[str]]] = [
    ("Technical", ["tech", "driveway", "garage", "parking", "access", "gate", "street", "staging", "prod-office", "flatlet"]),
    ("Kitchen", ["kitchen", "pantry", "scullery", "espresso"]),
    ("Bathrooms", ["bath", "shower", "tub", "vanity", "ensuite", "en-suite"]),
    ("Bedrooms", ["bed", "suite", "master", "primary", "guest-suite", "loft-bed"]),
    ("Living areas", ["lounge", "living", "dining", "salon", "bar", "study", "library", "gallery", "hall", "foyer", "stair", "piano", "media", "cinema", "sunroom", "conservatory", "studio", "mezzanine"]),
    ("Exterior", ["hero", "pool", "deck", "terrace", "garden", "patio", "veranda", "balcony", "facade", "exterior", "roof", "ocean", "mountain", "view", "pond", "firepit", "pergola", "courtyard", "lawn", "cabin", "retreat"]),
]


def infer_category(filename: str) -> str:
    low = filename.lower()
    for category, keywords in CATEGORY_KEYWORDS:
        if any(k in low for k in keywords):
            return category
    return "Exterior"


def infer_caption(filename: str) -> str:
    stem = Path(filename).stem
    stem = re.sub(r"^\d+[-_\s]*", "", stem)
    stem = re.sub(r"[-_]+", " ", stem).strip()
    if not stem:
        return "Location photograph"
    return stem[0].upper() + stem[1:]


def load_manifest(manifest_path: Path | None) -> Dict[str, Dict[str, str]]:
    if not manifest_path:
        return {}
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    mapping: Dict[str, Dict[str, str]] = {}
    if isinstance(data, list):
        for item in data:
            if isinstance(item, dict) and item.get("file"):
                mapping[item["file"]] = item
    elif isinstance(data, dict):
        for k, v in data.items():
            if isinstance(v, dict):
                mapping[k] = v
            elif isinstance(v, str):
                mapping[k] = {"caption": v}
    return mapping


def slugify(value: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return s or "location"


def save_resized_jpeg(img: Image.Image, dest: Path, max_dim: int, quality: int) -> None:
    copy = img.copy()
    copy.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    if copy.mode not in ("RGB", "L"):
        copy = copy.convert("RGB")
    elif copy.mode == "L":
        copy = copy.convert("RGB")
    copy.save(dest, format="JPEG", quality=quality, optimize=True, progressive=True)


def build_css() -> str:
    return """/* SA Locations — Architectural Editorial Gallery (11-oriole system) */
:root {
  --paper: #fafaf7;
  --ink: #122e30;
  --teal: #076561;
  --border: #d7dcd8;
  --gap: clamp(8px, 1vw, 18px);
}
* { box-sizing: border-box; }
html { background: var(--paper); }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font: 600 14px/1.4 "Manrope", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
button { cursor: pointer; border: 0; background: none; color: inherit; font: inherit; padding: 0; }
svg { display: block; flex-shrink: 0; }
.wrap { width: 90%; max-width: 1680px; margin: 0 auto; }

header { border-bottom: 1px solid var(--border); }
.bar { height: 84px; display: flex; align-items: center; justify-content: space-between; gap: 30px; }
.brand { font-size: 29px; font-weight: 800; letter-spacing: -1.6px; line-height: 1; color: var(--ink); text-decoration: none; white-space: nowrap; }
.actions { display: flex; align-items: center; gap: 14px; }
.saved { display: inline-flex; align-items: center; gap: 8px; height: 44px; padding: 0 14px; border-radius: 40px; }
.saved:hover { background: #e9eeeb; }
.saved svg { width: 20px; height: 20px; }
.saved[aria-pressed="true"] { color: var(--teal); }
#count { min-width: 24px; height: 24px; padding: 0 7px; border-radius: 999px; background: #e6ece8; font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; display: inline-flex; align-items: center; justify-content: center; }
.pill { display: inline-flex; align-items: center; justify-content: center; gap: 9px; height: 44px; padding: 0 23px; border-radius: 40px; background: var(--ink); color: #fff; text-decoration: none; white-space: nowrap; transition: background-color .18s ease; }
.pill:hover { background: var(--teal); }
.pill svg { width: 16px; height: 16px; }

.heading { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin: clamp(32px, 4.7vh, 64px) 0 30px; }
.location { display: inline-flex; align-items: center; gap: 7px; font-size: 11px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; color: var(--teal); }
.location svg { width: 16px; height: 16px; }
h1 { margin: 10px 0 0 -0.05em; font-size: clamp(46px, 4.7vw, 90px); font-weight: 500; letter-spacing: -0.052em; line-height: 1.08; }

.controls { display: flex; align-items: center; gap: 14px; flex-shrink: 0; font-variant-numeric: tabular-nums; }
.counter { display: flex; align-items: center; gap: 12px; font-size: 13px; font-weight: 700; margin-right: 6px; }
.line { width: 64px; height: 1px; background: #a4b5b2; }
.total { color: #687875; }
.controls button, .top button, .bottom button { width: 46px; height: 46px; border-radius: 50%; border: 1px solid #bfcac6; display: inline-flex; align-items: center; justify-content: center; transition: background-color .18s ease, border-color .18s ease, color .18s ease; }
.controls button:hover { background: var(--ink); border-color: var(--ink); color: #fff; }
.controls svg, .top svg, .bottom svg { width: 20px; height: 20px; }

.feature-wrap { position: relative; }
#feature { display: grid; grid-template-columns: 1.85fr 1fr; grid-template-rows: 1fr 1fr; gap: var(--gap); height: clamp(420px, min(41vw, 62vh), 840px); }
#feature .tile:first-child { grid-row: 1 / -1; }
.mobile-controls { display: none; }

.tile { position: relative; border-radius: 12px; overflow: hidden; background: #dce4e1; }
.tile .open { display: block; width: 100%; height: 100%; cursor: zoom-in; }
.tile img { display: block; width: 100%; height: 100%; object-fit: cover; user-select: none; -webkit-user-select: none; -webkit-user-drag: none; pointer-events: none; animation: appear .4s ease; transition: transform .6s cubic-bezier(.22,1,.36,1); }
.tile:hover img { transform: scale(1.025); }
@keyframes appear { from { opacity: .4; } }

.like { position: absolute; top: 14px; right: 14px; width: 40px; height: 40px; border-radius: 50%; background: #102c3240; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid #ffffff6b; color: #fff; display: inline-flex; align-items: center; justify-content: center; transition: background-color .18s ease, color .18s ease, border-color .18s ease; }
.like svg { width: 19px; height: 19px; }
.like:hover, .like[aria-pressed="true"] { background: #fff; border-color: #fff; color: var(--teal); }
.like[aria-pressed="true"] svg path { fill: currentColor; }

#collection { margin-top: clamp(28px, 3.6vh, 44px); }
.toolbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: clamp(18px, 2.2vh, 28px); scroll-margin-top: 24px; }
nav { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
nav button { height: 40px; padding: 0 17px; border-radius: 30px; font-size: 13.5px; color: #526260; transition: background-color .16s ease, color .16s ease; }
nav button:hover { background: #e9eeeb; color: var(--ink); }
nav button[aria-pressed="true"] { background: var(--teal); color: #fff; }
.density { display: flex; align-items: center; gap: 4px; }
.density button { width: 38px; height: 38px; border-radius: 8px; display: inline-flex; align-items: center; justify-content: center; color: #7b8887; }
.density button:hover { background: #e9eeeb; color: var(--ink); }
.density button[aria-pressed="true"] { background: #e2ece8; color: var(--teal); }
.density svg { width: 18px; height: 18px; }

#grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--gap); margin-bottom: 60px; }
#grid .tile { aspect-ratio: 1.5; }
#grid.compact { grid-template-columns: repeat(5, 1fr); }
#grid.compact .like { width: 34px; height: 34px; top: 10px; right: 10px; }
#grid.compact .like svg { width: 16px; height: 16px; }

.empty { padding: 80px 20px; margin-bottom: 60px; border: 1px solid var(--border); border-radius: 12px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 18px; color: #687875; }
.empty p { margin: 0; font-size: 16px; font-weight: 500; }

dialog { position: fixed; inset: 0; width: 100vw; max-width: none; height: 100dvh; max-height: none; margin: 0; padding: 0; border: 0; background: #0b1718; color: #fff; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; overflow: hidden; }
dialog:not([open]) { display: none; }
dialog::backdrop { background: #0b1718; }
.top { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 3%; }
.top-actions { display: flex; gap: 10px; }
.top button, .bottom button { border-color: #ffffff47; color: #fff; }
.top button:hover, .bottom button:hover { background: #ffffff30; }
.top button[aria-pressed="true"] { background: #fff; border-color: #fff; color: var(--teal); }
.top button[aria-pressed="true"] svg path { fill: currentColor; }
#caption { margin: 0; font-size: 14px; font-weight: 500; color: #ffffffeb; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.stage { display: flex; align-items: center; justify-content: center; padding: 0 3%; min-height: 0; }
#photo { max-width: 100%; max-height: 100%; object-fit: contain; border-radius: 4px; user-select: none; -webkit-user-drag: none; pointer-events: none; }
.bottom { position: relative; display: flex; align-items: center; justify-content: center; gap: 20px; padding: 20px 3% 26px; }
#position { font-size: 13px; font-weight: 700; font-variant-numeric: tabular-nums; min-width: 56px; text-align: center; }
#play { position: absolute; right: 3%; }

@media (prefers-reduced-motion: reduce) {
  .tile img { animation: none; transition: none; }
}
@media (max-width: 760px) {
  .bar { height: 68px; gap: 16px; }
  .brand { font-size: clamp(17px, 5.4vw, 23px); letter-spacing: -1px; }
  .saved { padding: 0 8px; height: 38px; gap: 6px; }
  .saved .label { font-size: 0; position: absolute; width: 1px; height: 1px; overflow: hidden; }
  .pill { height: 38px; padding: 0 16px; font-size: 13px; }
  .heading { margin: 28px 0 20px; }
  .location { font-size: 9px; letter-spacing: 1.5px; }
  h1 { font-size: 9vw; margin: 8px 0 0 -0.04em; }
  .controls { display: none; }
  .mobile-controls { display: flex; gap: 8px; position: absolute; bottom: 12px; right: 12px; z-index: 3; }
  .mobile-controls button { width: 36px; height: 36px; border-radius: 50%; background: #102c325c; border: 1px solid #ffffff80; color: #fff; backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); display: inline-flex; align-items: center; justify-content: center; }
  .mobile-controls svg { width: 16px; height: 16px; }
  #feature { grid-template-columns: 1fr 1fr; grid-template-rows: 62vw 32vw; height: auto; }
  #feature .tile:first-child { grid-column: 1 / -1; grid-row: auto; }
  .tile { border-radius: 9px; }
  .like { top: 10px; right: 10px; width: 36px; height: 36px; background: #102c325c; border-color: #ffffff80; }
  .like svg { width: 17px; height: 17px; }
  .density { display: none; }
  #grid { grid-template-columns: repeat(2, 1fr); margin-bottom: 44px; }
  #grid .tile { aspect-ratio: 1.18; }
  .top button, .bottom button { width: 38px; height: 38px; }
}
@media (max-width: 360px) {
  .bar { gap: 9px; }
  .actions { gap: 6px; }
}
"""


def build_js(photos: List[dict], storage_key: str) -> str:
    photos_json = json.dumps(photos, ensure_ascii=False, indent=2)
    return f"""/* SA Locations — Zero-Dependency Editorial Gallery Engine (11-oriole system) */
(function () {{
  const PHOTOS = {photos_json};
  const STORAGE_KEY = {json.dumps(storage_key)};

  const ICONS = {{
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    large: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/></svg>',
    small: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="4.8" height="4.8" rx="1"/><rect x="9.6" y="3" width="4.8" height="4.8" rx="1"/><rect x="16.2" y="3" width="4.8" height="4.8" rx="1"/><rect x="3" y="9.6" width="4.8" height="4.8" rx="1"/><rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1"/><rect x="16.2" y="9.6" width="4.8" height="4.8" rx="1"/><rect x="3" y="16.2" width="4.8" height="4.8" rx="1"/><rect x="9.6" y="16.2" width="4.8" height="4.8" rx="1"/><rect x="16.2" y="16.2" width="4.8" height="4.8" rx="1"/></svg>'
  }};

  document.querySelectorAll('[data-icon]').forEach(el => {{
    el.innerHTML = ICONS[el.dataset.icon] || '';
  }});

  let saved = [];
  try {{
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(raw)) saved = raw.filter(id => PHOTOS.some(p => p.id === id));
  }} catch {{ saved = []; }}

  const featureEl = document.getElementById('feature');
  const gridEl = document.getElementById('grid');
  const navEl = document.getElementById('filters');
  const toolbarEl = document.getElementById('toolbar');
  const countEl = document.getElementById('count');
  const savedBtn = document.getElementById('saved');
  const numberEl = document.getElementById('number');
  const dialog = document.getElementById('viewer');
  const viewerImg = document.getElementById('photo');
  const captionEl = document.getElementById('caption');
  const positionEl = document.getElementById('position');
  const dlgLike = document.getElementById('like');
  const playBtn = document.getElementById('play');

  const pad = n => String(n).padStart(2, '0');
  const presentCats = ['Exterior', 'Living areas', 'Kitchen', 'Bedrooms', 'Bathrooms', 'Technical']
    .filter(c => PHOTOS.some(p => p.category === c));
  const tabs = ['All photos', ...presentCats, 'Favourites'];

  let featureIndex = 0;
  let filter = 'All photos';
  let viewerList = PHOTOS;
  let viewerIndex = 0;
  let timer = null;

  function persist() {{
    try {{ localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); }} catch {{}}
    countEl.textContent = saved.length;
    savedBtn.setAttribute('aria-pressed', String(filter === 'Favourites'));
    document.querySelectorAll('[data-like-id]').forEach(btn => {{
      const id = Number(btn.dataset.likeId);
      btn.setAttribute('aria-pressed', String(saved.includes(id)));
    }});
    if (dialog.open && viewerList[viewerIndex]) {{
      dlgLike.setAttribute('aria-pressed', String(saved.includes(viewerList[viewerIndex].id)));
    }}
  }}

  function toggleSave(id) {{
    saved = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id];
    persist();
    if (filter === 'Favourites') renderGrid();
  }}

  function makeTile(p, src, list, idx, withMobileControls) {{
    const div = document.createElement('div');
    div.className = 'tile';
    div.addEventListener('contextmenu', e => e.preventDefault());
    div.addEventListener('dragstart', e => e.preventDefault());

    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'open';
    open.setAttribute('aria-label', 'View ' + p.caption);
    const img = document.createElement('img');
    img.src = src;
    img.alt = p.caption;
    img.draggable = false;
    img.loading = withMobileControls ? 'eager' : 'lazy';
    open.appendChild(img);
    open.addEventListener('click', () => openViewer(list, idx, false));

    const like = document.createElement('button');
    like.type = 'button';
    like.className = 'like';
    like.dataset.likeId = String(p.id);
    like.setAttribute('aria-pressed', String(saved.includes(p.id)));
    like.setAttribute('aria-label', 'Favourite ' + p.caption);
    like.innerHTML = ICONS.heart;
    like.addEventListener('click', () => toggleSave(p.id));

    div.append(open, like);

    if (withMobileControls) {{
      const mc = document.createElement('div');
      mc.className = 'mobile-controls';
      const prev = document.createElement('button');
      prev.type = 'button'; prev.setAttribute('aria-label', 'Previous photograph'); prev.innerHTML = ICONS.left;
      prev.addEventListener('click', () => stepFeature(-1));
      const next = document.createElement('button');
      next.type = 'button'; next.setAttribute('aria-label', 'Next photograph'); next.innerHTML = ICONS.right;
      next.addEventListener('click', () => stepFeature(1));
      mc.append(prev, next);
      div.appendChild(mc);
    }}
    return div;
  }}

  function renderFeature() {{
    featureEl.innerHTML = '';
    const count = Math.min(3, PHOTOS.length);
    for (let k = 0; k < count; k++) {{
      const idx = (featureIndex + k) % PHOTOS.length;
      const p = PHOTOS[idx];
      const src = k === 0 ? p.full : p.thumb;
      featureEl.appendChild(makeTile(p, src, PHOTOS, idx, k === 0));
    }}
    numberEl.textContent = pad(featureIndex + 1);
  }}

  function stepFeature(d) {{
    if (!PHOTOS.length) return;
    featureIndex = (featureIndex + d + PHOTOS.length) % PHOTOS.length;
    renderFeature();
  }}

  function selection() {{
    if (filter === 'All photos') {{
      return PHOTOS.length <= 3 ? PHOTOS : [...PHOTOS.slice(3), ...PHOTOS.slice(0, 3)];
    }}
    if (filter === 'Favourites') return PHOTOS.filter(p => saved.includes(p.id));
    return PHOTOS.filter(p => p.category === filter);
  }}

  function renderNav() {{
    navEl.innerHTML = '';
    tabs.forEach(t => {{
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = t;
      btn.setAttribute('aria-pressed', String(t === filter));
      btn.addEventListener('click', () => {{
        filter = t;
        renderNav();
        renderGrid();
        persist();
      }});
      navEl.appendChild(btn);
    }});
  }}

  function renderGrid() {{
    const list = selection();
    gridEl.innerHTML = '';
    if (!list.length) {{
      gridEl.style.display = 'block';
      const empty = document.createElement('div');
      empty.className = 'empty';
      empty.innerHTML = '<p>Tap the heart on a photo to save it here.</p>';
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'pill';
      reset.textContent = 'Browse all photos';
      reset.addEventListener('click', () => {{
        filter = 'All photos';
        renderNav(); renderGrid(); persist();
      }});
      empty.appendChild(reset);
      gridEl.appendChild(empty);
      return;
    }}
    gridEl.style.display = 'grid';
    list.forEach((p, idx) => {{
      gridEl.appendChild(makeTile(p, p.thumb, list, idx, false));
    }});
  }}

  function syncPlay() {{
    playBtn.innerHTML = timer ? ICONS.pause : ICONS.play;
    playBtn.setAttribute('aria-label', timer ? 'Pause slideshow' : 'Play slideshow');
  }}

  function stopPlay() {{
    if (timer) {{ clearInterval(timer); timer = null; }}
    syncPlay();
  }}

  function startPlay() {{
    stopPlay();
    if (viewerList.length <= 1) return;
    timer = setInterval(() => showViewer(viewerIndex + 1), 4500);
    syncPlay();
  }}

  function showViewer(idx) {{
    viewerIndex = (idx + viewerList.length) % viewerList.length;
    const p = viewerList[viewerIndex];
    viewerImg.src = p.full;
    viewerImg.alt = p.caption;
    captionEl.textContent = p.caption;
    positionEl.textContent = (viewerIndex + 1) + ' / ' + viewerList.length;
    dlgLike.setAttribute('aria-pressed', String(saved.includes(p.id)));
  }}

  function openViewer(list, idx, auto) {{
    if (!list.length) return;
    viewerList = list;
    showViewer(idx);
    if (!dialog.open) dialog.showModal();
    if (auto) startPlay(); else stopPlay();
  }}

  document.getElementById('back').addEventListener('click', () => stepFeature(-1));
  document.getElementById('next').addEventListener('click', () => stepFeature(1));
  document.getElementById('show').addEventListener('click', () => openViewer(PHOTOS, featureIndex, true));
  savedBtn.addEventListener('click', () => {{
    filter = filter === 'Favourites' ? 'All photos' : 'Favourites';
    renderNav(); renderGrid(); persist();
    toolbarEl.scrollIntoView({{ behavior: 'smooth', block: 'start' }});
  }});

  document.getElementById('large').addEventListener('click', () => {{
    gridEl.classList.remove('compact');
    document.getElementById('large').setAttribute('aria-pressed', 'true');
    document.getElementById('small').setAttribute('aria-pressed', 'false');
  }});
  document.getElementById('small').addEventListener('click', () => {{
    gridEl.classList.add('compact');
    document.getElementById('large').setAttribute('aria-pressed', 'false');
    document.getElementById('small').setAttribute('aria-pressed', 'true');
  }});

  document.getElementById('close').addEventListener('click', () => {{ stopPlay(); dialog.close(); }});
  document.getElementById('prev').addEventListener('click', () => showViewer(viewerIndex - 1));
  document.getElementById('forward').addEventListener('click', () => showViewer(viewerIndex + 1));
  playBtn.addEventListener('click', () => (timer ? stopPlay() : startPlay()));
  dlgLike.addEventListener('click', () => {{ if (viewerList[viewerIndex]) toggleSave(viewerList[viewerIndex].id); }});
  dialog.addEventListener('close', stopPlay);
  dialog.addEventListener('contextmenu', e => e.preventDefault());

  let startX = null;
  featureEl.addEventListener('touchstart', e => {{ startX = e.touches[0].clientX; }}, {{ passive: true }});
  featureEl.addEventListener('touchend', e => {{
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) stepFeature(dx < 0 ? 1 : -1);
  }}, {{ passive: true }});

  let vStartX = null;
  viewerImg.parentElement.addEventListener('touchstart', e => {{ vStartX = e.touches[0].clientX; }}, {{ passive: true }});
  viewerImg.parentElement.addEventListener('touchend', e => {{
    if (vStartX === null) return;
    const dx = e.changedTouches[0].clientX - vStartX;
    vStartX = null;
    if (Math.abs(dx) > 50) showViewer(viewerIndex + (dx < 0 ? 1 : -1));
  }}, {{ passive: true }});

  window.addEventListener('keydown', e => {{
    if (dialog.open) {{
      if (e.key === 'ArrowLeft') {{ e.preventDefault(); showViewer(viewerIndex - 1); }}
      else if (e.key === 'ArrowRight') {{ e.preventDefault(); showViewer(viewerIndex + 1); }}
      else if (e.key === ' ') {{ e.preventDefault(); timer ? stopPlay() : startPlay(); }}
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') e.preventDefault();
    }} else {{
      if (e.key === 'ArrowLeft') stepFeature(-1);
      else if (e.key === 'ArrowRight') stepFeature(1);
    }}
  }});

  renderFeature();
  renderNav();
  renderGrid();
  persist();
}})();
"""


def build_html(title: str, location: str, total: int, ref_code: str | None) -> str:
    esc_title = html.escape(title)
    esc_loc = html.escape(location)
    total_pad = f"{total:02d}"
    meta_desc = f"{title} — {location}. Curated film and photography location presentation by SA Locations."
    if ref_code:
        meta_desc = f"{meta_desc} Ref: {ref_code}."
    esc_desc = html.escape(meta_desc)
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{esc_title} | SALocations</title>
  <meta name="description" content="{esc_desc}" />
  <meta property="og:title" content="{esc_title} | SALocations" />
  <meta property="og:description" content="{esc_desc}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="SALocations" />
  <meta property="og:image" content="./0.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
  <header>
    <div class="wrap bar">
      <a class="brand" href="./index.html" aria-label="SALocations home">SALocations</a>
      <div class="actions">
        <button type="button" id="saved" class="saved" aria-pressed="false">
          <span data-icon="heart"></span>
          <span class="label">Favourites</span>
          <span id="count">0</span>
        </button>
        <button type="button" id="show" class="pill">
          <span data-icon="play"></span>
          <span>Slideshow</span>
        </button>
      </div>
    </div>
  </header>

  <main class="wrap">
    <div class="heading">
      <div>
        <div class="location"><span data-icon="pin"></span><span>{esc_loc}</span></div>
        <h1>{esc_title}</h1>
      </div>
      <div class="controls" aria-label="Featured photographs controls">
        <div class="counter">
          <span id="number">01</span>
          <span class="line" aria-hidden="true"></span>
          <span class="total">{total_pad}</span>
        </div>
        <button type="button" id="back" aria-label="Previous photograph"><span data-icon="left"></span></button>
        <button type="button" id="next" aria-label="Next photograph"><span data-icon="right"></span></button>
      </div>
    </div>

    <section class="feature-wrap" aria-label="Featured photographs">
      <div id="feature"></div>
    </section>

    <section id="collection" aria-label="Photo collection">
      <div id="toolbar" class="toolbar">
        <nav id="filters" aria-label="Filter photos"></nav>
        <div class="density" aria-label="Grid density">
          <button type="button" id="large" aria-label="Large grid" aria-pressed="true"><span data-icon="large"></span></button>
          <button type="button" id="small" aria-label="Compact grid" aria-pressed="false"><span data-icon="small"></span></button>
        </div>
      </div>
      <div id="grid"></div>
    </section>
  </main>

  <dialog id="viewer" aria-label="Photo viewer">
    <div class="top">
      <p id="caption"></p>
      <div class="top-actions">
        <button type="button" id="like" aria-label="Save to favourites" aria-pressed="false"><span data-icon="heart"></span></button>
        <button type="button" id="close" aria-label="Close viewer"><span data-icon="close"></span></button>
      </div>
    </div>
    <div class="stage">
      <img id="photo" alt="" draggable="false" />
    </div>
    <div class="bottom">
      <button type="button" id="prev" aria-label="Previous photo"><span data-icon="left"></span></button>
      <span id="position" aria-live="polite">1 / {total}</span>
      <button type="button" id="forward" aria-label="Next photo"><span data-icon="right"></span></button>
      <button type="button" id="play" aria-label="Play slideshow"><span data-icon="play"></span></button>
    </div>
  </dialog>

  <script src="./gallery.js"></script>
</body>
</html>
"""


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Generate a zero-dependency 11-oriole-style SA Locations presentation site."
    )
    parser.add_argument("--input", required=True, help="Directory containing source photos")
    parser.add_argument("--output", required=True, help="Destination directory for generated site")
    parser.add_argument("--title", required=True, help="Property title (rendered as H1)")
    parser.add_argument(
        "--location",
        default="Western Cape, South Africa",
        help="Location eyebrow text",
    )
    parser.add_argument("--ref", default=None, help="Optional SA Locations reference code")
    parser.add_argument(
        "--manifest",
        default=None,
        help="Optional JSON file mapping filenames to captions & categories",
    )
    parser.add_argument(
        "--storage-key",
        default=None,
        help="localStorage key for saved favourites (defaults to sal-<slug>)",
    )
    args = parser.parse_args()

    in_dir = Path(args.input).resolve()
    out_dir = Path(args.output).resolve()
    if not in_dir.is_dir():
        raise SystemExit(f"Input directory not found: {in_dir}")
    out_dir.mkdir(parents=True, exist_ok=True)

    manifest = load_manifest(Path(args.manifest).resolve() if args.manifest else None)
    files = sorted(
        [p for p in in_dir.iterdir() if p.is_file() and p.suffix.lower() in SUPPORTED_EXTS],
        key=lambda p: p.name.lower(),
    )
    if not files:
        raise SystemExit(f"No supported image files ({', '.join(sorted(SUPPORTED_EXTS))}) found in {in_dir}")

    photos_meta: List[dict] = []
    for idx, src_path in enumerate(files):
        entry = manifest.get(src_path.name, {})
        caption = entry.get("caption") or infer_caption(src_path.name)
        category = entry.get("category") or infer_category(src_path.name)
        if category not in DEFAULT_CATEGORIES:
            category = "Exterior"

        with Image.open(src_path) as raw_img:
            img = ImageOps.exif_transpose(raw_img)
            save_resized_jpeg(img, out_dir / f"{idx}.jpg", max_dim=2200, quality=86)
            save_resized_jpeg(img, out_dir / f"s{idx}.jpg", max_dim=900, quality=80)

        photos_meta.append(
            {
                "id": idx,
                "full": f"./{idx}.jpg",
                "thumb": f"./s{idx}.jpg",
                "caption": caption,
                "category": category,
            }
        )

    storage_key = args.storage_key or f"sal-{slugify(args.title)}"
    (out_dir / "style.css").write_text(build_css(), encoding="utf-8")
    (out_dir / "gallery.js").write_text(build_js(photos_meta, storage_key), encoding="utf-8")
    (out_dir / "index.html").write_text(
        build_html(args.title, args.location, len(photos_meta), args.ref),
        encoding="utf-8",
    )

    print(f"Generated 11-oriole-style presentation in: {out_dir}")
    print(f"  Title:    {args.title}")
    print(f"  Location: {args.location}")
    print(f"  Photos:   {len(photos_meta)} full-res (2200px) + {len(photos_meta)} thumbs (900px)")


if __name__ == "__main__":
    main()
