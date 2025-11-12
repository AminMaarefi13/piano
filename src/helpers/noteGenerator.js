import { chordGenerator } from "./chordGenerator";

export const noteGenerator = (allowed) => {
  //   let allowed = ["aug7", "major", "minor"];
  //   console.log(allowed);
  const notes_all = Array(128)
    .fill(0)
    .map((_, i) => i + 1);
  let sliced_notes = notes_all.slice(60, 80);
  //   let sliced_notes = notes_all.slice(36, 86);

  let initial_notes = [];

  for (let i = 0; i < 10; i++) {
    if (i === 0) {
      const firstNote =
        sliced_notes[Math.floor(Math.random() * sliced_notes.length)];
      initial_notes.push(chordGenerator(firstNote, allowed));
    } else {
      const distance = 5;
      //   console.log(initial_notes[i - 1]);
      let index = sliced_notes.findIndex(
        (item) => item === initial_notes[i - 1][0] * 1
      );
      //   console.log(index);
      let new_slice = sliced_notes.slice(
        index - distance > 0 ? index - distance : 0,
        index + distance < sliced_notes.length
          ? index + distance
          : sliced_notes.length - 1
      );
      let new_slice_filtered = new_slice.filter(
        (item) => item !== initial_notes[i - 1][0] * 1
      );
      //   console.log(new_slice_filtered);
      let new_index = Math.floor(Math.random() * new_slice_filtered.length);
      let new_entry = new_slice_filtered[new_index];
      if (new_entry !== initial_notes[i - 1]) {
        initial_notes.push(
          chordGenerator(new_slice_filtered[new_index], allowed)
        );
      } else {
        initial_notes.push(
          chordGenerator(initial_notes[i - 1] + 1, allowed) || 80
        );
      }
    }
  }
  return initial_notes;
};

// const noteGenerator = () => {
//   const notes_all = Array(128)
//     .fill(0)
//     .map((_, i) => i + 1);
//   let sliced_notes = notes_all.slice(36, 94);

//   let initial_notes = [];

//   for (let i = 0; i < 10; i++) {
//     if (i === 0) {
//       initial_notes.push(
//         sliced_notes[Math.floor(Math.random() * sliced_notes.length)]
//       );
//     } else {
//       const distance = 12;
//       let index = sliced_notes.findIndex(
//         (item) => item === initial_notes[i - 1] * 1
//       );
//       let new_slice = sliced_notes.slice(
//         index - distance > 0 ? index - distance : 0,
//         index + distance < sliced_notes.length
//           ? index + distance
//           : sliced_notes.length - 1
//       );
//       let new_index = Math.floor(Math.random() * new_slice.length);
//       let new_entry = new_slice[new_index];
//       if (new_entry !== initial_notes[i - 1]) {
//         initial_notes.push(new_slice[new_index]);
//       } else {
//         initial_notes.push(initial_notes[i - 1] + 1 || 80);
//       }
//     }
//   }
//   return initial_notes;
// };
