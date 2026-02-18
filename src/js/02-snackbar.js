import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
const delay = document.querySelector('input[name="delay"]');
const form = document.querySelector('.form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const state = form.elements.state.value;
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(`✅ Fulfilled promise in ${delay.value}ms`);
      } else {
        reject(`❌ Rejected promise in ${delay.value}ms`);
      }
    }, delay.value);
  });
  promise
    .then(message => {
      iziToast.success({
        title: 'Success',
        message: message,
        position: 'topRight',
      });
    })
    .catch(message => {
      iziToast.error({
        title: 'Error',
        message: message,
        position: 'topRight',
      });
    });
});
