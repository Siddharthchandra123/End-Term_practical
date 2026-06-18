const inputElements = document.querySelectorAll('.number-input');
const submitButton = document.getElementById('submitButton');
const resultText = document.getElementById('resultText');

submitButton.addEventListener('click', () => {
  const values = Array.from(inputElements).map(input => {
    const value = parseFloat(input.value);
    return Number.isFinite(value) ? value : null;
  });

  if (values.some(value => value === null)) {
    resultText.textContent = 'Please enter all 5 numbers.';
    resultText.classList.remove('success');
    resultText.classList.add('error');
    return;
  } 

  const largest = Math.max(...values);
  resultText.textContent = `The largest number is ${largest}.`;
  resultText.classList.remove('error');
  resultText.classList.add('success');
});
