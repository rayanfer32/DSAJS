function binarySearch(arr, target) {
  let start = 0;
  let end = arr.length - 1;

  while (start <= end) {
    let middle = Math.ceil((start + end) / 2);

    if (arr[middle] == target) {
      return middle;
    } else if (target > arr[middle]) {
      start = middle;
    } else if (target < arr[middle]) {
      end = middle;
    }

    console.log({ start, middle, end });
  }

  return -1;
}

let r = binarySearch([1, 2, 3, 4, 5, 6, 7], 7);
console.log(r);
