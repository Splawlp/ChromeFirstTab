const form = document.querySelector('.searching-bar');
const input = document.getElementById('search');
const list = document.getElementById('search-suggestions');

const STORAGE_KEY = 'recentSearches';
const MAX_RECENT = 7;

let timer;
let controller;
let items = [];
let activeIndex = -1;
let typedQuery = '';

/* ---------- Recent searches ---------- */
function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveRecent(searches) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(searches));
  } catch (err) {
    console.error(err);
  }
}

function addRecent(query) {
  const text = query.trim();
  if (!text) return;

  const others = loadRecent().filter(
    (item) => item.toLowerCase() !== text.toLowerCase()
  );
  saveRecent([text, ...others].slice(0, MAX_RECENT));
}

function removeRecent(text) {
  saveRecent(loadRecent().filter((item) => item !== text));
}

function showRecent() {
  render(loadRecent(), '', true);
}

/* ---------- List open / close ---------- */
function openList() {
  if (!items.length) return;
  list.hidden = false;
  form.classList.add('open');
  input.setAttribute('aria-expanded', 'true');
}

function closeList() {
  list.hidden = true;
  form.classList.remove('open');
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
  activeIndex = -1;
}

function setActive(index) {
  const prev = list.children[activeIndex];
  prev?.classList.remove('active');
  prev?.setAttribute('aria-selected', 'false');

  activeIndex = index;
  const current = list.children[index];

  if (current) {
    current.classList.add('active');
    current.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', current.id);
    input.value = items[index];
  } else {
    input.removeAttribute('aria-activedescendant');
    input.value = typedQuery;
  }
}

/* ---------- Rendering ---------- */
function render(entries, query, isRecent = false) {
  items = entries;
  activeIndex = -1;

  list.replaceChildren(
    ...entries.map((text, i) => {
      const li = document.createElement('li');
      li.id = `suggestion-${i}`;
      li.dataset.index = i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');

      if (isRecent) {
        li.classList.add('recent');
        li.append(text);

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'remove';
        removeBtn.setAttribute('aria-label', `Remove "${text}" from history`);
        removeBtn.textContent = '×';
        li.append(removeBtn);
      } else if (text.toLowerCase().startsWith(query.toLowerCase())) {
        li.append(text.slice(0, query.length));
        const bold = document.createElement('b');
        bold.textContent = text.slice(query.length);
        li.append(bold);
      } else {
        li.textContent = text;
      }
      return li;
    })
  );

  if (items.length && document.activeElement === input) openList();
  else closeList();
}

/* ---------- Google suggestions ---------- */
async function fetchSuggestions(query) {
  controller?.abort();
  controller = new AbortController();

  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=uk&q=${encodeURIComponent(query)}`;

  try {
    const res = await fetch(url, { signal: controller.signal });
    const [, suggestions] = await res.json();
    render(suggestions, query);
  } catch (err) {
    if (err.name !== 'AbortError') console.error(err);
  }
}

/* ---------- Init ---------- */
export function initSuggestions() {
  input.addEventListener('input', () => {
    clearTimeout(timer);
    typedQuery = input.value;
    const query = input.value.trim();

    if (!query) {
      controller?.abort();
      showRecent();
      return;
    }

    timer = setTimeout(() => fetchSuggestions(query), 200);
  });

  input.addEventListener('keydown', (e) => {
    if (!items.length) return;

    if (list.hidden) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        openList();
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(activeIndex + 1 >= items.length ? -1 : activeIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(activeIndex - 1 < -1 ? items.length - 1 : activeIndex - 1);
    } else if (e.key === 'Escape') {
      input.value = typedQuery;
      closeList();
    }
  });

  function onFocusOrClick() {
    if (!input.value.trim()) showRecent();
    else openList();
  }

  input.addEventListener('focus', onFocusOrClick);
  input.addEventListener('click', onFocusOrClick);

  list.addEventListener('mousedown', (e) => {
    const li = e.target.closest('li');
    if (!li) return;
    e.preventDefault();

    const text = items[Number(li.dataset.index)];

    if (e.target.closest('.remove')) {
      removeRecent(text);
      showRecent();
      return;
    }

    input.value = text;
    form.requestSubmit();
  });

  form.addEventListener('submit', () => addRecent(input.value));

  document.addEventListener('click', (e) => {
    if (!form.contains(e.target)) closeList();
  });
}
