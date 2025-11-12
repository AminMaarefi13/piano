export function compare(array1, array2, strict) {
  console.log(array1);
  console.log(array2);
  if (!array1 || !array2) return false;
  console.log("1");
  if (array1.length !== array2.length) return false;
  console.log("2");
  for (let i = 0; i < array1.length; i++) {
    if (strict) {
      console.log("3");
      if (array1[i] !== array2[i]) {
        return false;
      }
    } else if (!array2.includes(array1[i])) {
      console.log("4");
      return false;
    }
  }
  return true;
}
