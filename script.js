function calculateResult() {
  function getScore(inputs) {
    let total = 0;
    for (let input of inputs) {
      let val = input.value.toUpperCase();
      if (!isNaN(val) && val !== '') {
        total += parseInt(val);
      }
    }
    return total;
  }

  const innings1 = document.querySelectorAll('#innings1 input');
  const innings2 = document.querySelectorAll('#innings2 input');

  const score1 = getScore(innings1);
  const score2 = getScore(innings2);

  const resultBox = document.getElementById('result');
  if (score1 > score2) {
    resultBox.textContent = `Innings 1 wins by ${score1 - score2} runs 🏆`;
  } else if (score2 > score1) {
    resultBox.textContent = `Innings 2 wins by ${score2 - score1} runs 🏆`;
  } else {
    resultBox.textContent = "It's a tie! 🤝";
  }
} 