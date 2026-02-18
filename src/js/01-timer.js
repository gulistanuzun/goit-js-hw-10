import flatpickr from 'flatpickr';
import iziToast from 'izitoast';
import 'flatpickr/dist/flatpickr.min.css';
import 'izitoast/dist/css/iziToast.min.css';

const button = document.querySelector('button[data-start]');
const days = document.querySelector('span[data-days]');
const hours = document.querySelector('span[data-hours]');
const minutes = document.querySelector('span[data-minutes]');
const seconds = document.querySelector('span[data-seconds]');
let userSelectedDate;
const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    userSelectedDate = selectedDates[0];
    if (new Date() > userSelectedDate) {
      iziToast.error({
        title: 'Error',
        message: 'Please choose a date in the future',
      });
      button.disabled = true;
    }
    if (userSelectedDate > new Date()) {
      button.disabled = false;
    }
    console.log(selectedDates[0]);
  },
};

flatpickr('#datetime-picker', options);
button.addEventListener('click', event => {
  setInterval(() => {
    const date = userSelectedDate - new Date();
    const convert = convertMs(date);
    days.textContent = addLeadingZero(convert.days);
    hours.textContent = addLeadingZero(convert.hours);
    minutes.textContent = addLeadingZero(convert.minutes);
    seconds.textContent = addLeadingZero(convert.seconds);
  }, 1000);
});

function addLeadingZero(value) {
  const text = value.toString();
  if (value < 10) {
    return text.padStart(2, '0');
  }
  return text;
}

function convertMs(ms) {
  // Number of milliseconds per unit of time
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  // Remaining days
  const days = Math.floor(ms / day);
  // Remaining hours
  const hours = Math.floor((ms % day) / hour);
  // Remaining minutes
  const minutes = Math.floor(((ms % day) % hour) / minute);
  // Remaining seconds
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}
