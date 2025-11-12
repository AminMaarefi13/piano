import { useEffect, useState } from "react";
import NoteSheet from "./components/NoteSheet";
import Midi from "./components/Midi";
import Timer from "./components/Timer";
import Keyboard from "./components/Keyboard";
import { compare } from "./helpers/compare";
import { noteGenerator } from "./helpers/noteGenerator";
import ChordSelect from "./components/ChordSelect";
import ClefSelect from "./components/ClefSelect";

function App() {
  const [notes, setNotes] = useState([]);
  const [index, setIndex] = useState([0, 1, 2, 3]);
  const [input, setInput] = useState([]);
  const [startTime, setStartTime] = useState("");
  const [start, setStart] = useState(false);
  const [stop, setStop] = useState(false);
  const [newGame, setNewGame] = useState(false);
  const [animationClass, setAnimationClass] = useState("");
  const [showDiv, setShowDiv] = useState(false);
  const [startIndex, setStartIndex] = useState(true);
  const [keyboardStyle, setKeyboardStyle] = useState(false);
  const [chords, setChords] = useState(false);
  const [selectedChords, setSelectedChord] = useState(["P1"]);
  const [selectedClefs, setSelectedClefs] = useState(["g"]);

  useEffect(() => {
    let initial_notes = noteGenerator(selectedChords);

    console.log(initial_notes);
    setNotes(initial_notes);
  }, [newGame, selectedChords]);

  const handleInput = () => {};

  const handleAnimationEnd = () => {
    if (start) {
      setShowDiv(true);
      setTimeout(() => {
        setStartTime(Date.now());
      }, 200);
    }
  };

  useEffect(() => {
    if (start) {
      console.log(input);
      console.log(notes);
      if (input?.length === 0 || notes[0]?.length === 0) return;
      console.log(Date.now() - start);
      if (input?.length !== notes[0]?.length) return;
      console.log("4");
      console.log(Date.now() - start);
      if (compare(input, notes[0])) {
        console.log("5");
        console.log(Date.now() - start);
        console.log(input);
        console.log(notes);
        console.log(notes.length);
        if (notes.length === 1) {
          console.log(Date.now() - start);
          setStop(true);
          setStart(false);
          setShowDiv(false);
          setAnimationClass("");
          return;
        }
        console.log(Date.now() - start);
        console.log("6");
        setNotes((prevNote) => {
          // const a = [...prevNote];
          const a = [...prevNote];
          if (!compare(a[0], input)) {
            console.log("dddddddddd");
            console.log(a);
            return a;
          } else {
            a.shift();
            console.log("ggggggggggg");
            console.log(a);
            return a;
          }
        });
        console.log(Date.now() - start);
        console.log("7");
        setIndex((prevIndex) => {
          let g = [];
          let y = [...prevIndex];
          for (const i in y) {
            if (i === "0") {
              g.push(y.slice(-1)[0]);
            } else {
              g.push(y[i - 1]);
            }
          }
          console.log(g);
          return g;
        });
        console.log(Date.now() - start);
        console.log("8");
      }
      setTimeout(() => {
        setInput([]);
        console.log("9");
      }, 300);
    }
  }, [input, notes, start]);

  const timerStart = () => {
    if (!startIndex) {
      setNewGame((prevNewGame) => {
        return !prevNewGame;
      });
    }
    setAnimationClass("outAnimation");
    setStop(false);
    setStart(true);
    setStartIndex(false);
    setStartTime("");

    console.log(`timerStart: ${Date.now()}`);
  };

  // const timerStop = () => {
  //   setStop(true);
  // };
  const keyboardInputHandler = (inputs) => {
    console.log(keyboardStyle);
    console.log(inputs);
    // setInputSingleOctave((prevState) => {
    //   console.log(inputs);
    //   const a = new Set([...prevState, ...inputs]);
    //   console.log([...a]);
    //   return [...a];
    // });
    if (start) {
      if (!keyboardStyle) {
        // if (inputSingleOctave.length === notes[0]) {
        //   inputSingleOctave.every((item, i) => item.includes(notes[0][i])) &&
        //     setInput(notes[0]);
        //   // if (inputs.some((item) => compare([item], notes[0]))) {
        //   //   setInput(notes[0]);
        // } else return;
      } else {
        console.log(notes[0]);
        setInput((prevState) => {
          console.log(inputs);
          const a = new Set([...prevState, ...inputs]);
          console.log([...a]);
          return [...a];
        });
      }
    }
  };
  const changeKeyboardHandler = (e) => {
    e.preventDefault();
    setKeyboardStyle((prevState) => !prevState);
  };

  const changeChordsHandler = (e) => {
    e.preventDefault();
    setChords((prevState) => !prevState);
  };

  return (
    <div>
      <div className="buttonsContainer">
        <Timer start={startTime} stop={stop} />
      </div>
      <div className="buttonsContainer">
        <button onClick={changeKeyboardHandler}>Keyboard Style</button>
        <button onClick={changeChordsHandler}>Chords</button>
      </div>
      <div className="big-container">
        {showDiv && (
          <>
            {selectedClefs.includes("f") && !selectedClefs.includes("g") && (
              <div className="note-container">
                <NoteSheet
                  input={input}
                  clef={"f"}
                  notes={notes}
                  index={index}
                />
              </div>
            )}
            {selectedClefs.includes("g") && !selectedClefs.includes("f") && (
              <div className="note-container">
                <NoteSheet
                  input={input}
                  clef={"g"}
                  notes={notes}
                  index={index}
                />
              </div>
            )}
            {selectedClefs.includes("f") && selectedClefs.includes("g") && (
              <>
                <div className="note-container gCon">
                  <NoteSheet
                    input={input}
                    clef={"g"}
                    notes={notes}
                    index={index}
                  />
                </div>
                <div className="note-container fCon">
                  <NoteSheet
                    input={input}
                    clef={"f"}
                    notes={notes}
                    index={index}
                  />
                </div>
              </>
            )}
            {/* <div>
                <img
                className="joint"
                src="Accolade_fermante.png"
                alt="Accolade"
              />
              </div> */}
          </>
        )}
        {!showDiv && !chords && (
          <button
            className={`start-btn ${animationClass}`}
            onClick={timerStart}
            onTransitionEnd={handleAnimationEnd}
          >
            {startIndex ? "Start!" : "Play Again"}
          </button>
        )}
        {chords && !showDiv && (
          <div className="note-container">
            <ClefSelect
              selectedClefs={selectedClefs}
              setSelectedClefs={setSelectedClefs}
            />
            <ChordSelect
              selectedChords={selectedChords}
              setSelectedChord={setSelectedChord}
            />
          </div>
        )}
      </div>
      {/* <div>{notes}</div>
      <form onSubmit={submitHandler}>
        <input
          type="number"
          min="20"
          max="90"
          placeholder="60"
          ref={inputRef}
        />
        <button type="submit">Enter Note</button>
      </form> */}

      {/* <button onClick={timerStop}>Stop</button> */}
      <Keyboard
        inputsKeyboard={keyboardInputHandler}
        notes={notes}
        keyboardStyle={keyboardStyle}
      />
      <Midi onMIDISuccess={handleInput} input={input} setInput={setInput} />
    </div>
  );
}

export default App;
