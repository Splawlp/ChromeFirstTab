<div align="center">

# 🌿 My Start Page

**The first thing I see when I open Chrome.**
Everything I need in one place: beautiful, convenient, and different every time.

`HTML` · `CSS` · `JavaScript` · `Chrome Extension (Manifest V3)`

</div>

---

## ✨ About

This is a Chrome extension that replaces the default new tab with my own page. It opens together with the browser and gives me everything I need every day, with no extra clicks and no blank white screens.

The idea is simple: **one glance, and I already know everything important**, and it's a pleasure to look at.

---

## 🎯 Features

### 🗂️ Beautiful tabs

- All open tabs shown as neat cards with icons and titles
- Grouping by site or topic
- Quick switching, closing, and pinning right from the start page
- Search across open tabs

### ⚡ Quick daily info

- 🕐 Clock and date
- 🌤️ Weather in my city
- 💱 Currency exchange rates
- ✅ To-do list for today
- 🔗 Favorite links one click away
- 🔍 Search bar

### 🎨 Always-random design

Every time I open Chrome, the page looks different:

- random background (patterns, waves, bubbles, nature)
- random motivational quote

### 🧩 Extras for later

I'll add these as needed (see the [Roadmap](#-roadmap)).

---

## 🚀 Installation

### Make it open when Chrome starts

The extension overrides the **new tab** page. To have it show up on browser startup too:

1. Open `chrome://settings/onStartup`
2. Choose **Open the New Tab page**

---

## 📁 Project structure

```
my-start-page/
├── index.html          # main page
├── css/
│   ├── style.css        # main styles
├── js/
│   ├── main.js          # entry point
│
├── images/              # icons and backgrounds
├── .prettierrc          # code style
└── README.md
```

---

## 🛠️ Tech stack

| What                   | What for                             |
| ---------------------- | ------------------------------------ |
| **HTML / CSS / JS**    | the page itself, no extra frameworks |
| **Manifest V3**        | modern Chrome extension format       |
| `chrome_url_overrides` | replacing the new tab page           |
| `chrome.tabs`          | listing and managing open tabs       |
| `chrome.storage`       | saving settings and the to-do list   |
| **Prettier**           | clean, consistent code               |

Starter `manifest.json`:

```json
{
  "manifest_version": 3,
  "name": "My Start Page",
  "version": "0.1.0",
  "description": "A beautiful and useful new tab with a random design",
  "chrome_url_overrides": {
    "newtab": "newtab.html"
  },
  "permissions": ["tabs", "storage"]
}
```

---

## 🗺️ Roadmap

**Stage 1: Foundation**

- [ ] Basic extension structure
- [ ] New tab override
- [ ] Clock and date
- [ ] Search bar

**Stage 2: Tabs**

- [ ] Open tabs as cards
- [ ] Switching and closing tabs
- [ ] Grouping and search

**Stage 3: Daily info**

- [ ] Weather
- [ ] To-do list
- [ ] Quick links

**Stage 4: Design**

- [ ] Random backgrounds
- [ ] Light and dark themes

**💡 Ideas for later**

- [ ] Focus timer / Pomodoro
- [ ] Notes
- [ ] Deadline countdown
- [ ] Habit tracker
- [ ] Ukrainian / English language switch
- [ ] Users bg-image (selection from the offered options or a random choice based on a given query)
- [ ] A random quote for motivation or encouragement

---

## 💬 Notes to self

- Keep it simple: first make it work, then make it pretty, then make it cool
- Build every new feature as a separate module in `js/`
- Store all data locally, no unnecessary servers
- For weather and currency, pick APIs that don't need a key, or move the key into settings

---

## 📜 License

A project for personal use and learning. 💚

<div align="center">

Made with ☕ and curiosity about front-end

</div>
