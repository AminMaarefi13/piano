import NoteItem from "./NoteItem";
import { dummy_classes } from "../helpers/dummy_classes";

const Input = (props) => {
  let no_input = " ";
  const r = document.querySelector(":root");
  let classes = [];
  let lines_classes = [];
  if (props.input !== " ") {
    const t = dummy_classes.filter(
      (item) => props.input * 1 === item.code * 1
    )[0];
    r.style.setProperty("--code_wrong", `${t.top}`);
    classes.push(t.class);
    lines_classes.push(t.lines);
  } else {
    no_input = "no-input";
    classes.push("no-disp");
    lines_classes.push(" ");
  }

  return (
    <>
      <NoteItem
        className={`${classes[0]} wrong ${no_input}`}
        classes={"no"}
        lineClasses={lines_classes[0]}
      />
    </>
  );
};

export default Input;
