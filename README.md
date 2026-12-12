# Session 35 – API Part 3: Displaying API Data

Rebuilt from the **iNSTANT FULL-ON-SW** recording *"session-35 API Part3 _2026-10-28"* (`api_js_instant37`).

## What the session covered
- Refactoring `getApi()` to use **`this`** inside `onreadystatechange` (`this.readyState`, `this.status`, `this.responseText`).
- `JSON.parse(result)` – *string to JSON (array of objects)*; `console.log` to inspect it.
- Showing one photo first (`mohamed[0].url`, `.title`, `.id`) with `querySelector("img").src = …`.
- **Template literals** (`` `…${mohamed[i].url}…` ``) to build a card, then a `for` loop that concatenates every card into `basket` and writes `document.querySelector(".test").innerHTML = basket` once.
- Trying the **Bootstrap 6 alpha** CDN (new `md:col-4` class syntax) inspected in DevTools.

## Project
All 5000 jsonplaceholder photos as cards (rendered 60 at a time with a *Load more* button).

## Run
Open `index.html` (needs internet).
