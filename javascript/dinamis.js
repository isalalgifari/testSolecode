const readline = require('readline');

function findMaxInMin(arr, groupSize) {
  if (groupSize <= 0 || groupSize > arr.length) {
    return null;
  }

  let minValues = [];

  for (let i = 0; i <= arr.length - groupSize; i++) {
    let subset = arr.slice(i, i + groupSize);
    let minVal = Math.min(...subset);
    minValues.push(minVal);
  }

  return Math.max(...minValues);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Masukkan array angka (pisahkan dengan koma): ', (arrInput) => {
  const arr = arrInput.split(',').map(Number);

  rl.question('Masukkan ukuran subset: ', (sizeInput) => {
    const groupSize = parseInt(sizeInput);

    const result = findMaxInMin(arr, groupSize);
    console.log('Hasil:', result);

    rl.close();
  });
});
