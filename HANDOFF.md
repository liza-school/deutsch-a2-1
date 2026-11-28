# Handoff — Німецька A2.1 (Beste Freunde, курс для Лізи)

_Updated: 2026-11-28_

## Що це
Інтерактивний тренажер лексики + неправильних дієслів за підручником **Beste Freunde A2.1**
(Hueber), за шаблоном сиблінгів у `e:\Classes-Liza\` (course/ engine + GitHub Pages).
Аудиторія — **Ліза** (дитячі правила подачі: прості приклади, містки One Piece + Гаррі Поттер,
світла/темна тема). Самонавчання по підручниках; книга = база, нічого не спотворювати.

## Scope
- Лексика: **всі слова A2.1 з глосарія, Lektion 19–27** (A2.1 = L19–27, 9 лекцій).
- Неправильні дієслова: Präsens / Präteritum / Perfekt.
- Розширювано: нова секція пізніше = новий файл уроку + рядок coverage.
- **Без Anki** — тільки веб (GitHub Pages).

## Джерела (лежать у Dropbox, поза репо)
`C:\Users\Valerii\Dropbox\Deutch\Beste_Feunde\A2.1\` — глосарій
`BF_A2_1_Glossar_Dt_Ukrainisch.228154.pdf` (головне джерело), Kursbuch, Grammatikheft.

## Стан
- [x] Папка курсу + структура `course/{css,js/lessons,tools,data,img}`.
- [x] **Екстракція глосарія → `course/data/words.json`**: 620 слів, L19–27, 321 іменник
      (артикль+множина розпарсені). Координатний парсер (pdfplumber) замість -table —
      прибирає дрейф колонок. Latin-i→Cyrillic-і виправлено.
  - Residual (потребує cleanup + людська звірка по лекціях, закон "книга=база"):
    умлаут-множина `..e` губиться в частини іменників; 2–3 діалектні записи messy;
    курсивні (не-основні) слова глосарій у тексті не маркує — не відфільтровані.
- [x] Рушій `course/js/engine.js` (роутинг, картки, таблиці дієслів, квіз DE↔UA, прогрес
      localStorage, озвучка Web Speech) + `css/app.css` (токени сиблінга, der/die/das колір,
      містки op/hp) + `index.html`.
- [x] **Пілот Lektion 19** `js/lessons/l19.js`: 61 слово (з глосарія) + 6 неправильних дієслів
      (liegen/stehen/hängen/tun/nehmen/anziehen, стандартні форми) + bridge One Piece
      «Thousand Sunny» + 14 прикладів One Piece/HP. `node --check` OK; headless-Chrome рендер
      home/learn/verbs підтверджено.
- Рішення по щільності прикладів: **bridge на лекцію + приклад на кожне дієслово й важке слово**.
- [ ] Генерація L20–27 (bridge + дієслова + приклади на кожну) — великий контент-крок.
- [ ] Курація повного списку неправильних дієслів A2.1 (інвентар з глосарія, форми стандартні).
- [ ] `tools/check.js` (headless Chrome, як у сиблінгів), `coverage.json`.
- [ ] AGENTS.md, CLAUDE-PUBLISH.md, README.md, .gitignore; `course/tools/parse_glossary.py`
      (перенести парсер; залежність pdfplumber).
- Білд-артефакти (тимчасово в projects-теці агента): `scratch_parse2.py` (парсер глосарія),
      `scratch_gen_l19.py` (генератор уроку), venv у scratchpad з pdfplumber.

## Відкрите рішення (блокує контент-фазу)
Приклади-містки One Piece/HP: per-word (620 речень, багато, ризик помилок у нім.) vs
per-Lektion bridge-сцена + приклади лише на дієсловах/важких словах (менше, якісніше).
Рекомендація — друге.

## Опубліковано
- Репо **github.com/liza-school/deutsch-a2-1** (public, main), GitHub Pages УВІМКНЕНО.
- Сайт LIVE: **https://liza-school.github.io/deutsch-a2-1/** (200 OK).
- Коміти: `[DEU-0]` пілот L19; `[DEU-0]` емодзі+іконка+умлаут-іменники.
- Залишки: умлаут-множина іменників (`die Schränke`) порожня — відновити в cleanup;
  портал `Предмети` ще без картки німецької (окреме репо).

## Твої гейти (агент не робить без тебе)
GitHub-репо `liza-school/deutsch-a2-1`, git init/commit/push, Pages, правка порталу `Предмети`.
Збірка локальна; парсер потребує pdfplumber (venv у scratchpad; для коміту — занести залежність
у AGENTS.md).

## Build
Парсер: `scratch_parse2.py` (у projects-теці агента) читає глосарій-PDF через pdfplumber,
пише `course/data/words.json`. Згодом переноситься в `course/tools/parse_glossary.py`.

## Next action
Отримати рішення по обсягу прикладів → витягти дієслова → зібрати рушій + уроки L19 як пілот →
показати робочу L19 → тоді решта лекцій.
