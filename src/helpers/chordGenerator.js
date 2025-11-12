import { chords } from "./chords";
import { randomItemObject } from "./randomItemObject";

export function chordGenerator(rootNote, allowed) {
  const filteredChords = Object.keys(chords)
    .filter((item) => allowed.includes(item))
    .reduce((obj, key) => {
      obj[key] = chords[key];
      return obj;
    }, {});
  //   console.log(filteredChords);
  let arr = randomItemObject(filteredChords);
  //   console.log(arr);
  let generated = arr.map((item) => rootNote + item);
  //   console.log(generated);
  return generated;
}
