'use strict';

const form = document.getElementById('form-lich');
const dayInput = document.getElementById('day-input');
const monthInput = document.getElementById('month-input');
const yearInput = document.getElementById('year-input');
const errorEl = document.getElementById('form-error');

const calYear = document.getElementById('cal-year');
const calMonth = document.getElementById('cal-month');
const calDay = document.getElementById('cal-day');
const calWeekday = document.getElementById('cal-weekday');
const calGreeting = document.getElementById('loi-chao');

const weekdayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function getGreetingByHour(hour) {
  if (hour < 12) return 'Chào buổi sáng!';
  if (hour < 18) return 'Chào buổi chiều!';
  return 'Chào buổi tối!';
}

function formatWeekday(date) {
  const raw = weekdayFormatter.format(date);
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function renderCalendar(date) {
  calYear.textContent = String(date.getFullYear());
  calMonth.textContent = `Tháng ${date.getMonth() + 1}`;
  calDay.textContent = String(date.getDate());
  calWeekday.textContent = formatWeekday(date);
  calGreeting.textContent = getGreetingByHour(new Date().getHours());
}

function initToday() {
  const now = new Date();
  dayInput.value = String(now.getDate());
  monthInput.value = String(now.getMonth() + 1);
  yearInput.value = String(now.getFullYear());
  renderCalendar(now);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorEl.textContent = '';

  const day = Number.parseInt(dayInput.value, 10);
  const month = Number.parseInt(monthInput.value, 10);
  const year = Number.parseInt(yearInput.value, 10);

  if (Number.isNaN(day) || Number.isNaN(month) || Number.isNaN(year)) {
    errorEl.textContent = 'Vui lòng nhập đầy đủ Ngày, Tháng, Năm.';
    return;
  }

  const date = new Date(year, month - 1, day);
  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isValid) {
    errorEl.textContent = 'Ngày tháng năm không hợp lệ. Vui lòng kiểm tra lại.';
    return;
  }

  renderCalendar(date);
});

initToday();
