import { WEATHER_KEY } from './config.js';

const currentDate = new Date();
const dateText = currentDate.toLocaleDateString('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

function setDate() {
  document.getElementById('date').innerHTML = `
  <p class='date-day quick-info-title'>${dateText}</p>
  <p id='date-time' class='quick-info-desc'>${currentDate.toLocaleTimeString('uk-UA', { timeStyle: 'short' })}</p>
`;
}

function updateTime() {
  document.getElementById('date-time').innerText =
    `${new Date().toLocaleTimeString('uk-UA', { timeStyle: 'short' })}`;
}

export function initDateTime() {
  setDate();
  updateTime();
  setInterval(updateTime, 1000);
}

function getPosition() {
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => resolve(position.coords),
      reject
    );
  });
}

export async function getWeatherCity() {
  let coords = await getPosition();

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${WEATHER_KEY}&units=metric`
  );
  const data = await res.json();

  document.getElementById('temp').innerHTML = `
    <img class='temp-icon' src='https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png' alt='${data.weather[0].description}' loading='lazy'>
    <div class='temp-text'>
      <p class='quick-info-title'>${data.name}</p>
      <p class='quick-info-desc'>${data.main.temp.toFixed(1)}°</p>
    </div>
  `;
}
