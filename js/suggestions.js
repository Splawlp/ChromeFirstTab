const input = document.getElementById('search');
const list = document.getElementById('search-suggestions');

let timer;
let controller;

async function fetchSuggestions(query) {
  controller?.abort();
  controller = new AbortController();

  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=uk&q=${encodeURIComponent(query)}`;

  try {
    const res = await fetch(url, { signal: controller.signal });
    const [, suggestions] = await res.json();

    list.replaceChildren(
      ...suggestions.map((text) => {
        const option = document.createElement('option');
        option.value = text;
        return option;
      })
    );
  } catch (err) {
    if (err.name !== 'AbortError') console.error(err);
  }
}

export function initSuggestions() {
  input.addEventListener('input', () => {
    clearTimeout(timer);
    const query = input.value.trim();

    if (!query) {
      list.replaceChildren();
      return;
    }

    timer = setTimeout(() => fetchSuggestions(query), 250);
  });
}
