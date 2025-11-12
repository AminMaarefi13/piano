import { useState } from "react";
import Key from "./Key";

const Keyboard = ({ inputsKeyboard, keyboardStyle, notes }) => {
  const [inputSingleOctave, setInputSingleOctave] = useState([]);

  const inputsForward = (inputs) => {
    setInputSingleOctave((prevState) => {
      console.log(inputs);
      const a = new Set([...prevState, ...inputs]);
      console.log([...a]);
      return [...a];
    });
    if (!keyboardStyle) {
      if (inputSingleOctave.length === notes[0]) {
        inputSingleOctave.every((item, i) => item.includes(notes[0][i])) &&
          setInputSingleOctave(notes[0]);
        // if (inputs.some((item) => compare([item], notes[0]))) {
        //   setInput(notes[0]);
      } else return;
    }
    inputsKeyboard(inputs);
  };

  const OctaveFull = (octave) => {
    return (
      <div
        className="keys-container"
        style={
          octave === -1
            ? {
                minWidth: "50%",
                fontSize: "1rem",
              }
            : {
                minWidth: "13.8%",
                fontSize: "0.7rem",
              }
        }
      >
        <Key
          id="c"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Do
        </Key>
        <Key
          id="cs"
          className="black-key"
          inputs={inputsForward}
          octave={octave}
        >
          Do#
        </Key>
        <Key
          id="d"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Re
        </Key>
        <Key
          id="ds"
          className="black-key"
          inputs={inputsForward}
          octave={octave}
        >
          Re#
        </Key>
        <Key
          id="e"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Mi
        </Key>
        <Key
          id="f"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Fa
        </Key>
        <Key
          id="fs"
          className="black-key"
          inputs={inputsForward}
          octave={octave}
        >
          Fa#
        </Key>
        <Key
          id="g"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Sol
        </Key>
        <Key
          id="gs"
          className="black-key"
          inputs={inputsForward}
          octave={octave}
        >
          Sol#
        </Key>
        <Key
          id="a"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          La
        </Key>
        <Key
          id="as"
          className="black-key"
          inputs={inputsForward}
          octave={octave}
        >
          La#
        </Key>
        <Key
          id="b"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Si
        </Key>
      </div>
    );
  };
  const OctaveFirst = (octave) => {
    return (
      <div
        className="keys-container"
        style={{
          fontSize: "0.7rem",
        }}
      >
        <Key
          id="a"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          La
        </Key>
        <Key
          id="as"
          className="black-key"
          inputs={inputsForward}
          octave={octave}
        >
          La#
        </Key>
        <Key
          id="b"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Si
        </Key>
      </div>
    );
  };
  const OctaveLast = (octave) => {
    return (
      <div
        className="keys-container"
        style={{
          fontSize: "0.7rem",
        }}
      >
        <Key
          id="c"
          className="white-key"
          inputs={inputsForward}
          octave={octave}
        >
          Do
        </Key>
      </div>
    );
  };
  return (
    <div>
      {!keyboardStyle ? (
        <div
          className="roll-container"
          style={{
            maxWidth: "70%",
          }}
        >
          {OctaveFull(-1)}
        </div>
      ) : (
        <div className="roll-container">
          {OctaveFirst(0)}
          {OctaveFull(1)}
          {OctaveFull(2)}
          {OctaveFull(3)}
          {OctaveFull(4)}
          {OctaveFull(5)}
          {OctaveFull(6)}
          {OctaveFull(7)}
          {OctaveLast(8)}
        </div>
      )}
    </div>
  );
};

export default Keyboard;
