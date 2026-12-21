
const calendarForm = document.getElementById("calendar-form");

const yearEl = document.getElementById("year");
const monthEl = document.getElementById("month");
const dayEl = document.getElementById("day");
const weekdayEl = document.getElementById("weekday");
const greetingEl = document.getElementById("greeting");
const messageEl = document.getElementById("message");

const inputDay = document.getElementById("input-day");
const inputMonth = document.getElementById("input-month");
const inputYear = document.getElementById("input-year");

const monthNames = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4",
  "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8",
  "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
];

function displayGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greetingEl.textContent = "Chào buổi sáng!";
  } else if (hour < 18) {
    greetingEl.textContent = "Chào buổi chiều!";
  } else {
    greetingEl.textContent = "Chào buổi tối!";
  }
}

function printCalendar(day, month, year) {
  const selectedDate = new Date(year, month - 1, day);

  if (
    selectedDate.getFullYear() !== year ||
    selectedDate.getMonth() !== month - 1 ||
    selectedDate.getDate() !== day
  ) {
    messageEl.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng nhập lại.";
    return;
  }

  const weekdayName = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(selectedDate);

  yearEl.textContent = year;
  monthEl.textContent = monthNames[month - 1];
  dayEl.textContent = day;
  weekdayEl.textContent = weekdayName.charAt(0).toLocaleUpperCase("vi-VN") +
    weekdayName.slice(1);

  messageEl.textContent = "";
}

calendarForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const day = Number(inputDay.value);
  const month = Number(inputMonth.value);
  const year = Number(inputYear.value);

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    day < 1 ||
    month < 1 ||
    month > 12 ||
    year < 1
  ) {
    messageEl.textContent = "Vui lòng nhập ngày, tháng, năm hợp lệ.";
    return;
  }

  printCalendar(day, month, year);
});

const today = new Date();

inputDay.value = today.getDate();
inputMonth.value = today.getMonth() + 1;
inputYear.value = today.getFullYear();

printCalendar(today.getDate(), today.getMonth() + 1, today.getFullYear());
displayGreeting();
