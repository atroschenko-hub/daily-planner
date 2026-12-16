# Ежедневник

Личное приложение для рабочих заметок: быстрый ввод, теги, задачи, дедлайны, выгрузка за период.

## Что внутри

- `index.html` — приложение.
- `manifest.webmanifest` — паспорт PWA: имя, иконки, цвета.
- `sw.js` — service worker для офлайн-режима.
- `icons/` — иконки «Монодон» 192, 512 и maskable 512 px (`*-monodon.png`), исходник логотипа (`logo-green-1024.png`); старые имена `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` оставлены с тем же изображением для совместимости.
- `_headers` — правило Netlify: отдавать `manifest.webmanifest` с типом `application/manifest+json`.

## Локальный запуск

Service worker не работает при открытии файла через `file://`. Нужен локальный сервер:

```powershell
python -m http.server 8080
```

или

```powershell
npx serve .
```

Затем открыть `http://localhost:8080`.

## Деплой на Netlify

- Build command: оставить пустым.
- Publish directory: `.` (корень репозитория).
- HTTPS Netlify включает автоматически.

## Запасной адрес: GitHub Pages

- https://atroschenko-hub.github.io/daily-planner/
- Публикуется автоматически из ветки `main` (GitHub Pages → Source: Deploy from a branch → `main` / `/ (root)`) при push в `main`.
- Нужен для устройств, где корпоративная сеть режет Netlify; данные синхронизируются через тот же код подключения (localStorage у доменов свой, поэтому код вводится один раз).

## Данные и синхронизация

Данные хранятся в localStorage браузера; резервная копия — JSON-файл через меню «Ещё».
Синхронизация с облаком: Google Таблица + Apps Script Web App (код и инструкция — в приватном репозитории `ежедневник/sync`). В приложении нажмите кнопку статуса в шапке («локально» / «облако») и вставьте код подключения. Адрес и токен в публичном репозитории не хранятся.
