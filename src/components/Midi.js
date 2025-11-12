const Midi = ({ onMIDISuccess, input, setInput }) => {
  const updateDevices = (event) => {
    console.log(event);
    console.log(event.port);

    console.log(
      `Name: ${event.port.name}, Brand: ${event.port.manufacturer}, State: ${event.port.state}, Type: ${event.port.type}`
    );
  };
  const success = (midiAccess) => {
    console.log(midiAccess);
    midiAccess.addEventListener("statechange", updateDevices);

    const inputs = midiAccess.inputs;
    console.log(inputs);

    inputs.forEach((input) => {
      console.log(input);
      // input.onmidimessage = handleInput;
      input.addEventListener("midimessage", handleInput);
    });
  };
  const failure = () => {
    console.log("Could not connect MIDI");
  };
  const handleInput = (inputMidi) => {
    const command = inputMidi.data[0];
    const note = inputMidi.data[1];
    const velocity = inputMidi.data[2];
    console.log(command, note, velocity);

    const noteOn = (note) => {
      setInput((prevState) => {
        if ([...prevState].includes(note)) {
          return [...prevState];
        } else {
          onMIDISuccess([...prevState, note]);
          return [...prevState, note];
        }
      });
    };

    const noteOff = (note) => {
      setInput((prevState) => {
        if ([...prevState].includes(note)) {
          const filtered = [...prevState].filter((item) => item !== note);
          return filtered;
        } else {
          return [...prevState];
        }
      });
      // console.log(note);
    };

    switch (command) {
      case 144:
        if (velocity > 0) {
          noteOn(note);
        } else {
          noteOff(note);
        }
        break;
      case 128:
        noteOff(note);
        break;
      default:
        break;
    }
  };

  console.log(input);
  if (navigator.requestMIDIAccess) {
    navigator.requestMIDIAccess().then(success, failure);
  }
  return <div></div>;
};

export default Midi;
// onmidimessage={handleInput}
