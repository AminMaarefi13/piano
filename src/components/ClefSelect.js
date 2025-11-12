const ClefSelect = ({ selectedClefs, setSelectedClefs }) => {
  console.log(selectedClefs);
  const selectHandler = (val) => {
    console.log(val);
    if (!selectedClefs.includes(val)) {
      setSelectedClefs((prevState) => [...prevState, val]);
    } else {
      if (selectedClefs.length === 1) return;
      setSelectedClefs((prevState) =>
        [...prevState].filter((item) => item !== val)
      );
    }
  };
  return (
    <>
      <div>Select Clefs</div>
      <label>
        <input
          type="checkbox"
          value={"g"}
          checked={selectedClefs.includes("g")}
          onChange={(e) => selectHandler(e.target.value)}
        />
        {"g"}
      </label>
      <label>
        <input
          type="checkbox"
          value={"f"}
          checked={selectedClefs.includes("f")}
          onChange={(e) => selectHandler(e.target.value)}
        />
        {"f"}
      </label>
    </>
  );
};

export default ClefSelect;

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
