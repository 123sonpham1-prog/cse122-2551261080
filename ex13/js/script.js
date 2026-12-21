
const digitElements = {
  hourTens: document.getElementById("hour-tens"),
  hourOnes: document.getElementById("hour-ones"),
  minuteTens: document.getElementById("minute-tens"),
  minuteOnes: document.getElementById("minute-ones"),
  secondTens: document.getElementById("second-tens"),
  secondOnes: document.getElementById("second-ones")
};

const colons = [
  document.getElementById("colon-1"),
  document.getElementById("colon-2")
];

const greetingEl = document.getElementById("greeting");

function formatTwoDigits(number) {
  return String(number).padStart(2, "0");
}

function setImage(element, digit) {
  element.src = "images/0" + digit + ".gif";
  element.alt = "Chữ số " + digit;
}

function updateClock() {
  const currentTime = new Date();

  const hours = formatTwoDigits(currentTime.getHours());
  const minutes = formatTwoDigits(currentTime.getMinutes());
  const seconds = formatTwoDigits(currentTime.getSeconds());

  setImage(digitElements.hourTens, hours[0]);
  setImage(digitElements.hourOnes, hours[1]);
  setImage(digitElements.minuteTens, minutes[0]);
  setImage(digitElements.minuteOnes, minutes[1]);
  setImage(digitElements.secondTens, seconds[0]);
  setImage(digitElements.secondOnes, seconds[1]);

  updateGreeting(currentTime.getHours());
}

function updateGreeting(hour) {
  if (hour < 12) {
    greetingEl.textContent = "Chào buổi sáng";
  } else if (hour < 18) {
    greetingEl.textContent = "Chào buổi chiều";
  } else {
    greetingEl.textContent = "Chào buổi tối";
  }
}

function blinkColons() {
  colons.forEach(function (colon) {
    colon.classList.toggle("hidden");
  });
}

updateClock();
setInterval(updateClock, 1000);
setInterval(blinkColons, 500);
