import { ACCESS_KEY } from './config.js';
import { initDateTime } from './quickInfo.js';
import { initSuggestions } from './suggestions.js';

// fetch(
//   `https://api.unsplash.com/photos/random?orientation=landscape&query=winter&client_id=${ACCESS_KEY}`
// )
//   .then((res) => res.json())
//   .then((data) => {
//     document.body.style.backgroundImage = `url(${data.urls.raw})`;
//     document.getElementById('author').innerHTML =
//       `<a href='${data.urls.raw}'>By: ${data.user.name}</a>`;
//   });

initDateTime();
initSuggestions();
