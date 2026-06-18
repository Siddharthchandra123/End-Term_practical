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

  let largest = values[0];

  if (values[1] > largest) {
    largest = values[1];
    if (values[2]   > largest) {
      largest = values[2];
      if (values[3] > largest) {
        largest = values[3];
        if (values[4] > largest) {
          largest = values[4];
        }
      } else {
        if (values[4] > largest) {
          largest = values[4];
        }
      }
    } else {
      if (values[3] > largest) {
        largest = values[3];
        if (values[4] > largest) {
          largest = values[4];
        }
      } else {
        if (values[4] > largest) {
          largest = values[4];
        }
      }
    }
  } else {
    if (values[2] > largest) {
      largest = values[2];
      if (values[3] > largest) {
        largest = values[3];
        if (values[4] > largest) {
          largest = values[4];
        }
      } else {
        if (values[4] > largest) {
          largest = values[4];
        }
      }
    } else {
      if (values[3] > largest) {
        largest = values[3];
        if (values[4] > largest) {
          largest = values[4];
        }
      } else {
        if (values[4] > largest) {
          largest = values[4];
        }
      }
    }
  }

  resultText.textContent = `The largest number is: ${largest}`;
  resultText.classList.remove('error');
  resultText.classList.add('success');
});