function linearSearch(arr, target) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
      result.push(i);
    }
  }
  if (result.length === 0) return -1;
  return result;
}


let r = linearSearch([1,2,3,4,5,6,4,2], 4)
console.log(r)
