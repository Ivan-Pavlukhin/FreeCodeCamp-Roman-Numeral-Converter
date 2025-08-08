function convertToRoman(num) {
  const romanNumerals = [
    { M: 1000 },
    { CM: 900 },
    { D: 500 },
    { CD: 400 },
    { C: 100 },
    { XC: 90 },
    { L: 50 },
    { XL: 40 },
    { X: 10 },
    { IX: 9 },
    { V: 5 },
    { IV: 4 },
    { I: 1 },
  ];
  const romanNumeralArr = [];
  let rest = num;

  for (const e of romanNumerals) {
    const romanNum = Object.keys(e)[0];
    const arabNum = e[romanNum];

    const amountRomanNum = Math.floor(rest / arabNum);
    if (amountRomanNum >= 1) {
      for (let i = amountRomanNum; i > 0; i--) {
        romanNumeralArr.push(romanNum);
      }
      rest = rest - amountRomanNum * arabNum;
    }
  }

  return romanNumeralArr.join('');
}

console.log(convertToRoman(29));
