function subarrays(arr) {
  let result = [];
  let temp = [];
  function recurse(arr, i) {
    if (i >= arr.length) {
      return result.push([...temp]);
    }

    temp.push(arr[i]);
    recurse(arr, i + 1);
    temp.pop();
    recurse(arr, i + 1);
  }

  recurse(arr, 0);
  return result;
}

let r = subarrays([1, 2, 3]);
console.log(r);
