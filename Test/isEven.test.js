const isEven = require('../Js/isEven');

describe('Unit test cho hàm isEven', () => {

  test('Số chẵn trả về true', () => {
    expect(isEven(4)).toBe(true);
  });

  test('Số lẻ trả về false', () => {
    expect(isEven(7)).toBe(false);
  });

  test('Số 0 là số chẵn', () => {
    expect(isEven(0)).toBe(true);
  });

});
