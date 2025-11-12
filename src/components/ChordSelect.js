import { chords } from "../helpers/chords";

const labelArr = Object.keys(chords);
console.log(labelArr);
function combGenerator(length) {
  return Object.keys(chords)
    .filter((item) => chords[item].length === +length)
    .reduce((arr, key) => {
      arr.push(key);
      return arr;
    }, []);
}
const oneNote = combGenerator(1);
const twoNotes = combGenerator(2);
const threeNotes = combGenerator(3);
const fourNotes = combGenerator(4);
const fiveNotes = combGenerator(5);
console.log(oneNote);
console.log(twoNotes);
console.log(threeNotes);
console.log(fourNotes);
console.log(fiveNotes);

const labelsArray = [
  ["Single Note", oneNote],
  ["Two Notes", twoNotes],
  ["Three Notes", threeNotes],
  ["Four Notes", fourNotes],
  ["Five Notes", fiveNotes],
];

const ChordSelect = ({ selectedChords, setSelectedChord }) => {
  console.log(selectedChords);
  const selectHandler = (val) => {
    console.log(val);
    if (!selectedChords.includes(val)) {
      setSelectedChord((prevState) => [...prevState, val]);
    } else {
      if (selectedChords.length === 1) return;
      setSelectedChord((prevState) =>
        [...prevState].filter((item) => item !== val)
      );
    }
  };
  const selectCategoryHandler = (val) => {
    const valArr = val.split(",");
    console.log(valArr);
    console.log(...valArr);
    console.log(new Set(valArr));
    if (!valArr.every((item) => selectedChords.includes(item))) {
      setSelectedChord((prevState) => {
        console.log([...new Set(...prevState, ...valArr)]);
        return [...new Set([...prevState, ...valArr])];
      });
    } else {
      if (selectedChords.length === valArr.length) return;
      setSelectedChord((prevState) =>
        [...prevState].filter((item) => {
          console.log(!valArr.includes(item));
          return !valArr.includes(item);
        })
      );
    }
    // if (!valArr.some((item) => selectedChords.includes(item))) {
    //   setSelectedChord((prevState) => [...prevState, ...valArr]);
    // } else {
    //   console.log(selectedChords);
    //   console.log(selectedChords.length === valArr.length);
    //   if (selectedChords.length === valArr.length) return;
    //   setSelectedChord((prevState) =>
    //     [...prevState].filter((item) => {
    //       console.log(!valArr.includes(item));
    //       return !valArr.includes(item);
    //     })
    //   );
    // }
  };
  return (
    <>
      <div>Select Chords</div>
      {labelsArray.map((item, i) => {
        return (
          <>
            <div>
              <label key={i}>
                <input
                  type="checkbox"
                  value={item[1]}
                  checked={item[1].every((item) =>
                    selectedChords.includes(item)
                  )}
                  onChange={(e) => selectCategoryHandler(e.target.value)}
                />
                {item[0]}
              </label>
            </div>

            {item[1].map((items, j) => {
              return (
                <>
                  <label key={j}>
                    <input
                      type="checkbox"
                      value={items}
                      checked={selectedChords.includes(items)}
                      onChange={(e) => selectHandler(e.target.value)}
                    />
                    {items}
                  </label>
                </>
              );
            })}
          </>
        );
      })}
      {/* <div>Select Chords</div>
      <div>Triads</div>
      <input type="checkbox" defaultValue={"Major"} ="Major" /> */}
    </>
  );
};

export default ChordSelect;

// const [checked, setChecked] = React.useState(false);

// const handleChange = () => {
//   setChecked(!checked);
// };

// return (
//   <div>
//     <Checkbox
//       label="My Value"
//       value={checked}
//       onChange={handleChange}
//     />

//     <p>Is "My Value" checked? {checked.toString()}</p>
//   </div>
// );
// };

// const Checkbox = ({ label, value, onChange }) => {
// return (
//   <label>
//     <input type="checkbox" checked={value} onChange={onChange} />
//     {label}
//   </label>
// );
// };
