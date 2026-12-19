<div align="center">

<img src="logo.png" alt="Metior logo" width="128" height="128">

# METIOR

**Play. Test. Grow.**
A free showcase of HTML5 games where indie developers test their ideas on real players.

[![HTML5](https://img.shields.io/badge/HTML5-games-black?style=for-the-badge&logo=html5&logoColor=white)](#)
[![No ads](https://img.shields.io/badge/ads-none-black?style=for-the-badge)](#)
[![No sign-up](https://img.shields.io/badge/sign--up-not%20needed-black?style=for-the-badge)](#)
[![EN / RU](https://img.shields.io/badge/lang-EN%20%7C%20RU-black?style=for-the-badge)](#)

**[▶ Open Metior](https://dipodev20.github.io/Metior-mini-app/)** · [Submit a game](#-submit-your-game) · [Русский](#-по-русски)

</div>

---

## ✨ What is Metior?

Metior is a small platform for **browser games**. Players open the site and play instantly: no downloads, no accounts, no ads.

Developers send in their games. After a quick safety check, the game goes into the catalog. Then the developer can see how players react: which games get played and which ones people like. A mini version of a future game is a cheap way to find out whether the idea works **before** spending months on a full release on Google Play or the App Store.

## 🚀 Features

- 🎮 **Instant play.** Games run right in the browser, on phones and desktops.
- 🔍 **Search and tags.** Find games by name, author or genre.
- ❤️ **Favorites and recently played.** Saved only in your browser.
- 🌍 **English and Russian** interface.
- 🌌 **Animated meteor background** with reduced-motion support.
- 🛡️ **Safe by design.** Every game runs in a sandboxed frame.
- 🚫 **No ads, no trackers, no sign-up.**

## 🧑‍💻 Submit your game

Have a mini version of your game? Send it to Metior:

1. Make a game that runs in the browser (HTML + JS, a single `index.html` is enough).
2. Email it (a zip or a link) to **danilarenamara1102@gmail.com** with the title, your name and a short description.
3. Confirm that **you are the author** and allow publishing it on Metior.
4. I check the game for safety and, if it is fine, add it to the catalog.

**Rules for games:**
- Your own work, or one you have the right to publish.
- No malware, no hidden redirects, no third-party ads, no data collection without a clear notice.
- Nothing hateful, adult or illegal.
- The game must work on both mobile and desktop, if possible.

You keep all the rights to your game, and you can ask to remove it at any time.

## 🔒 Security

Third-party code is never fully trusted:

- Every game is **reviewed manually** before it is published.
- Games run in an `<iframe>` with the browser `sandbox` attribute.
- A game hosted on the same domain as the site gets **no** access to the site's data. Full access is given only to games on a separate domain.
- Only `http`, `https` and `file` game addresses are allowed.
- All text on the page is inserted with `textContent` to prevent XSS.

## 🗂️ Project structure

```
Metior-mini-app/
├── index.html      # main page
├── privacy.html    # privacy policy (EN / RU)
├── script.js       # games list, search, player, i18n, background
├── style.css       # styles
├── logo.png        # logo
├── favicon.png     # site icon
└── games/          # games
    ├── box-parkour/    # index.html, icon.webp, cover.webp
    └── tracear/        # index.html, icon.webp, cover.webp
```

## ➕ Adding a game (for the maintainer)

1. Put the game into `games/<game-id>/index.html`, plus a square `icon.webp` (catalog tile) and a wide `cover.webp` (top of the game card).
2. Add a block to the `GAMES` array in `script.js`:

```js
{
  id: 'my-game', title: 'My Game', author: 'Author name', tags: ['arcade'],
  icon: 'games/my-game/icon.webp', cover: 'games/my-game/cover.webp', url: 'games/my-game/index.html',
  desc: { en: 'Short description.', ru: 'Короткое описание.' }
},
```

Optional fields: `coverRatio` (cover width / height, default 2.2), `perms: ['camera']` (permissions for the game frame: `camera`, `microphone`, `screen-wake-lock`) and `trusted: true`. **Use `trusted` only for your own games**: it lets the game use `localStorage` and the camera, but also lifts the isolation from the site's data. Third-party games must stay without it.

3. Commit, and the game appears in the catalog. Tapping a game opens a bottom card (cover, icon, title, description, **PLAY** button).

To host games on a separate domain, put them there and set the address in `script.js`:

```js
const GAMES_ORIGIN = 'https://your-games-domain.example';
```

## 🗺️ Roadmap

- [x] Catalog, search, tags, favorites
- [x] Safe game player
- [x] English and Russian interface
- [x] Ads removed
- [ ] Separate domain for games
- [ ] Play and like counters for developers
- [ ] "For developers" page with a submission form
- [ ] Developer dashboard with game statistics

## 📬 Contact

Daniel Rysbekov · **danilarenamara1102@gmail.com**

---

## 🇷🇺 По-русски

**Metior** — бесплатная витрина браузерных HTML5-игр. Игроки запускают игры сразу, без установки, регистрации и рекламы. Разработчики присылают свои мини-версии игр, получают проверку и размещение на сайте и видят, как на них реагируют люди. Так можно проверить идею до выхода полной версии в Google Play или App Store.

**Хотите разместить игру?** Напишите на **danilarenamara1102@gmail.com**: название, имя автора, краткое описание и архив или ссылку. В письме подтвердите, что вы автор и разрешаете размещение на Metior. Игра проходит проверку на безопасность и затем попадает в каталог.

**Требования:** своя работа, без вредоносного кода, скрытых редиректов и сторонней рекламы, без запрещённого контента.

<div align="center">

Made with ☄️ by Daniel Rysbekov

</div>
