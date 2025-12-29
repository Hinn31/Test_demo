const calculateScore = require('../Js/calculateScore');

describe('Unit test cho hàm calculateScore', () => {

  test('Trả lời đúng 5 câu', () => {
    expect(calculateScore(5)).toBe(50);
  });

  test('Không có câu trả lời đúng', () => {
    expect(calculateScore(0)).toBe(0);
  });

  test('Số câu đúng âm thì trả về 0', () => {
    expect(calculateScore(-3)).toBe(0);
  });

});
