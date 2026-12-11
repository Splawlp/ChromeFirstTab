const currentDate = new Date();
const dateText = currentDate.toLocaleDateString('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
});

function setDate() {
  document.getElementById('date').innerHTML = `
  <p class='date-day'>${dateText}</p>
  <p id='date-time'>${currentDate.toLocaleTimeString('uk-UA', { timeStyle: 'short' })}</p>
`;
}

function updateTime() {
  document.getElementById('date-time').innerText =
    `${new Date().toLocaleTimeString('uk-UA', { timeStyle: 'short' })}`;
}

export function initDateTime() {
  setDate();
  updateTime();
  setInterval(updateTime(), 1000);
}
