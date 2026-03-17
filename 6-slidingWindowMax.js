function maxNumInWindow(arr, k) {
  let result = [];
  for (let i = 0; i <= arr.length - k; i++) {
    result.push(Math.max(...arr.slice(i, i + k)));
  }
  return result;
}

let r = maxNumInWindow([1, 3, -1, -3, 5, 3, 6, 7, 9], 3);
console.log(r);
