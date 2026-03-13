function reverseString(str) {
  if (str.length <= 1) return str;
  return reverseString(str.substring(1)) + str.charAt(0);
}

let r = reverseString("hello");
console.log(r);
