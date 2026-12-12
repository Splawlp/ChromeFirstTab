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

I'll add these as needed (see the [Roadmap](#roadmap)).

---

## 🚀 Installation

### Make it open when Chrome starts

The extension overrides the **new tab** page. To have it show up on browser startup too:

1. Open `chrome://settings/onStartup`
2. Choose **Open the New Tab page**

---

## 📁 Project structure

```
ChromeFirstTab/
├── css/
│   └── style.css
├── imgs/
├── js/
│   ├── config.js
│   ├── quickinfo.js
│   ├── suggestion.js
│   └── main.js
├── public/
│   └── icons/
├── .gitignore
├── .prettierrc
├── index.html
├── manifest.json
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

<a id="roadmap"></a>

# 🗺️ Project Roadmap

## Stage 1: Foundation & Setup

- [x] Initialize Git repository
- [x] Create the basic Chrome Extension structure (Manifest V3)
- [x] Configure the New Tab page override
- [x] Build the main dashboard layout

## Stage 2: Core Dashboard

- [x] Digital clock and date
- [x] Google search bar
- [ ] Quick links / bookmarks
  - [ ] Create bookmark groups
  - [ ] Add, edit and remove bookmarks
  - [ ] Organize bookmarks into categories
  - [ ] Save bookmarks using localStorage
- [ ] Basic dashboard customization

## Stage 3: Daily Essentials

- [ ] Weather widget
- [ ] To-do list
  - [ ] Add and remove tasks
  - [ ] Mark tasks as completed
  - [ ] Save tasks using localStorage
- [ ] Daily quote widget

## Stage 4: Visual Design & Personalization

- [ ] Custom dashboard backgrounds
- [ ] Random background selection
- [ ] Light and dark themes
- [ ] Seasonal decorations and animations
  - [ ] Winter theme (snowfall, Christmas decorations)
- [ ] Show / hide dashboard widgets

## Stage 5: Productivity Tools

- [ ] YouTube quick search
- [ ] Simple focus timer / Pomodoro
- [ ] Notes widget
- [ ] Deadline countdown

## Stage 6: Advanced Customization

- [ ] Custom background selection from Unsplash
- [ ] Search for backgrounds using user-defined prompts
- [ ] Custom widget arrangement
- [ ] Ukrainian / English language switch

## Stage 7: Personalized News Feed

- [ ] Integrate a news feed
- [ ] Display news from different categories and sources
- [ ] Add reactions to news articles
- [ ] Track user preferences based on reactions
- [ ] Generate personalized news recommendations
- [ ] Continuously improve recommendations based on user feedback

---

## 💡 Future Ideas

- [ ] Additional dashboard widgets
- [ ] Seasonal theme variations
- [ ] Customizable widget layouts
- [ ] Personalized content and recommendations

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
