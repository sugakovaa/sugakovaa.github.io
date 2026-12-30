# Портфолио Арины Сугаковой

Одностраничный сайт: обычные HTML, CSS и JavaScript, без сборки и зависимостей.
Адрес после публикации: https://sugakovaa.github.io

## Как опубликовать в первый раз

Проще всего через [GitHub Desktop](https://desktop.github.com).

1. Распакуйте архив и оставьте папку `sugakovaa.github.io` там, где она будет храниться.
2. Войдите в GitHub Desktop под аккаунтом **sugakovaa**.
3. Выберите **File → Add local repository** и укажите эту папку.
4. Нажмите **Publish repository**:
   - имя должно быть ровно `sugakovaa.github.io`;
   - снимите галочку **Keep this code private**.
5. На github.com откройте репозиторий: **Settings → Pages**. В разделе **Build and deployment**
   должно стоять **Deploy from a branch**, ветка **main**, папка **/ (root)**.
   Если нет, выберите и нажмите **Save**.
6. Через несколько минут откройте https://sugakovaa.github.io

То же через терминал: создайте на github.com пустой публичный репозиторий
`sugakovaa.github.io` (без README), затем в папке сайта выполните:

```bash
git remote add origin https://github.com/sugakovaa/sugakovaa.github.io.git
git push -u origin main
```

## Как посмотреть сайт на своём компьютере

Откройте `index.html` в браузере двойным кликом.

## Как вносить изменения

Поправьте файлы, затем в GitHub Desktop напишите короткое описание,
нажмите **Commit to main** и **Push origin**. Сайт обновится через несколько минут.

| Что изменить | Где |
| --- | --- |
| Русские тексты, контакты | `index.html` |
| Английские тексты | `js/main.js`, словарь `EN` |
| Проекты: названия, описания, число кадров | `js/main.js`, список `PROJECTS` |
| Цвета, размеры, отступы | `css/style.css` |
| Картинка на первом экране | `images/hero.webp` |
| Заголовок, текст и обложка превью в мессенджерах | `index.html`, блок `OPEN GRAPH`; `images/og-cover.jpg` (1200×630) |

После правки `style.css` или `main.js` увеличьте номер версии в `index.html`
(`style.css?v=4` → `?v=5`), иначе браузеры могут показывать старый файл.

### Как добавить проект

1. Создайте папку `images/projects/<имя-латиницей>/` и положите в неё:
   - `01.webp`, `02.webp`, … — кадры галереи, до 1920 px по ширине;
   - `thumbs/01.webp`, `thumbs/02.webp`, … — их миниатюры, 240 px по ширине;
   - `card.webp` — обложка карточки, 1200 px по ширине.
2. В `js/main.js` скопируйте любой блок в `PROJECTS` и поменяйте `slug` (имя папки),
   `tag`, `brand`, `desc` и `shots`.
   `shots` — сколько кадров каждого типа, в порядке номеров: `render` — рендеры,
   `variant` — варианты отделки, `photo` — фото застройки, `drawing` — чертежи.

Регистр букв в именах файлов важен: на GitHub `Card.webp` и `card.webp` — разные файлы.
