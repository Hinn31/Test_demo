function calculateScore(correctAnswers) {
  if (correctAnswers < 0) return 0;
  return correctAnswers * 10;
}

module.exports = calculateScore;
