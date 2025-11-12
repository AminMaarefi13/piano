import Key from "./Key";

const Keyboard = (props) => {
  const inputsForward = (inputs) => {
    props.inputsKeyboard(inputs);
  };
  return (
    <div>
      <div className="roll-container">
        <div className="keys-container">
          <Key id="c" className="white-key" inputs={inputsForward}>
            Do
          </Key>
          <Key id="cs" className="black-key" inputs={inputsForward}>
            Do#
          </Key>
          <Key id="d" className="white-key" inputs={inputsForward}>
            Re
          </Key>
          <Key id="ds" className="black-key" inputs={inputsForward}>
            Re#
          </Key>
          <Key id="e" className="white-key" inputs={inputsForward}>
            Mi
          </Key>
          <Key id="f" className="white-key" inputs={inputsForward}>
            Fa
          </Key>
          <Key id="fs" className="black-key" inputs={inputsForward}>
            Fa#
          </Key>
          <Key id="g" className="white-key" inputs={inputsForward}>
            Sol
          </Key>
          <Key id="gs" className="black-key" inputs={inputsForward}>
            G#
          </Key>
          <Key id="a" className="white-key" inputs={inputsForward}>
            La
          </Key>
          <Key id="as" className="black-key" inputs={inputsForward}>
            La#
          </Key>
          <Key id="b" className="white-key" inputs={inputsForward}>
            Si
          </Key>
        </div>
      </div>
    </div>
  );
};

export default Keyboard;
