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

const arr = [8, 1, 6, 3, 66, 1, 8, 5];
const groupSize = 3;

console.log(findMaxInMin(arr, groupSize)); 
