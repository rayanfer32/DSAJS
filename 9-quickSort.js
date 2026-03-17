function quickSort(arr) {
  let pivot = arr[0];
  let left = [];
  let right = [];

  // base case
  if (arr.length <= 1) {
    return arr;
  }

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  console.log({left,pivot,right})
  let temp = [...quickSort(left), pivot, ...quickSort(right)];
  console.log("temp: ", temp);
  return temp;
}

let arr = [95,20,84,34,59,40,59];
console.log(quickSort(arr));
