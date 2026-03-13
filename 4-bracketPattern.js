function isValid(str) {
  let stack = [];
  let pairs = {
    ")": "(",
    "}": "{",
    "]": "[",
  };
  for (const char of str) {
    if (Object.values(pairs).includes(char)) {
      stack.push(char);
    } else {
      if (stack.length == 0) {
        return false;
      }

      let top = stack.pop();
      if (top != pairs[char]) {
        return false;
      }
    }
  }
  return stack.length == 0;
}

let r = isValid("{}([][({{{}})])");
console.log(r);
