const input = document.getElementById('name-input');
const output = document.getElementById('name-output');

input.addEventListener('input', onInputChange);

function onInputChange(event) {
  console.log(event.currentTarget.value);
  output.textContent =
    event.currentTarget.value === '' ? 'Anonymous' : event.currentTarget.value;
}
