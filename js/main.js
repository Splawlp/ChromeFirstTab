import { ACCESS_KEY } from './config.js';

fetch(
  `https://api.unsplash.com/photos/random?orientation=landscape&query=nature&client_id=${ACCESS_KEY}`
)
  .then((res) => res.json())
  .then((data) => {
    document.body.style.backgroundImage = `url(${data.urls.full})`;
    document.getElementById('author').textContent = `By: ${data.user.name}`;
  });
