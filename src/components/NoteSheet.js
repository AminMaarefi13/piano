import NoteItem from "./NoteItem";
import "./NoteSheet.css";
import { dummy_classes } from "../helpers/dummy_classes";
import { useEffect, useRef } from "react";

const all = Array(128)
  .fill(0)
  .map((_, i) => i + 1);

const NoteSheet = (props) => {
  /////////////////////////
  /////////////////////////
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const baseWidth = 1200; // عرض مرجع که scale=1 است (تنظیم کن)
    const baseNotePx = 24; // اندازهٔ نت در عرض مرجع (px)
    const minScale = 0.5; // حداقل ضریب
    const maxScale = 1.6; // حداکثر ضریب

    const update = () => {
      const w = el.clientWidth || window.innerWidth;
      const scale = Math.max(minScale, Math.min(maxScale, w / baseWidth));
      const noteSize = Math.round(baseNotePx * scale);
      el.style.setProperty("--note-scale", String(scale));
      el.style.setProperty("--note-size-px", `${noteSize}px`);
      el.style.setProperty("--sheet-width-px", `${w}px`);
    };

    const ro = new ResizeObserver(update);
    ro.observe(el);
    update();

    // fallback: resize window
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  /////////////////////////////
  ////////////////////////////

  const place =
    props.clef === "g"
      ? ["first", "second", "third", "fourth"]
      : ["first", "second", "third", "fourth"];

  let visible_notes = [];
  for (let i = 0; i < 4; i++) {
    if (props.notes[i]) {
      visible_notes.push(props.notes[i]);
    }
  }
  // console.log(visible_notes);
  // const r = document.querySelector(":root");

  let classes_map = [["no-disp"], ["no-disp"], ["no-disp"], ["no-disp"]];

  for (let i = 0; i < visible_notes.length; i++) {
    visible_notes[i]?.forEach((visibleItem, j) => {
      const e = dummy_classes.filter(
        (item) => visibleItem * 1 === item.code * 1
      )[0];
      // console.log(visibleItem);
      // console.log(e);
      classes_map[i][j] = [
        `${place[i]} ${e.class}`,
        all.filter((item) => visibleItem * 1 === item * 1)[0],
        `${+e.top}`,
        `${props.clef === "g" ? e.linesG : e.linesF}`,
        0,
        ` `,
      ];
      // console.log(classes_map);
    });
  }
  // console.log(classes_map);

  for (let i = 0; i < classes_map.length; i++) {
    // console.log(i);
    for (let j = 1; j < classes_map[i].length; j++) {
      // for (let j = classes_map[i].length - 2; j > -1; j--) {
      classes_map[i][j][4] = classes_map[i][j][2] - classes_map[i][j - 1][2];
      // console.log(classes_map[i][j][4]);
      classes_map[i][j - 1][5] !== "shiftRight" &&
      Math.abs(classes_map[i][j][4]) <= 5
        ? (classes_map[i][j][5] = "shiftRight")
        : (classes_map[i][j][5] = " ");
      // console.log(j);
    }
  }
  // console.log(classes_map);

  // classes_map[0]
  //   ? r.style.setProperty(
  //       props.clef === "g" ? "--code_firstG" : "--code_firstF",
  //       props.clef === "g" ? classes_map[0][2] : classes_map[0][2] - 60
  //     )
  let classes = [[], [], [], []];
  for (let i = 0; i < 4; i++) {
    classes_map[i]?.forEach((classes_mapItem) => {
      // console.log(classes_mapItem);
      if (classes_mapItem !== "no-disp") {
        // console.log("1");
        classes[i].push(classes_mapItem[0]);
      } else {
        // console.log("2");
        classes[i].push("no-disp");
      }
    });
  }
  // console.log(classes);
  // console.log(classes_map);
  let lines_classes = [[], [], [], []];
  for (let i = 0; i < 4; i++) {
    classes_map[i]?.forEach((classes_mapItem) => {
      if (classes_mapItem) {
        // console.log(classes_mapItem);
        // console.log(classes_map[i]);
        // console.log(props.index);
        lines_classes[i].push(classes_mapItem[3]);
      } else {
        lines_classes[i].push(" ");
      }
    });
  }
  // for (let i = 0; i < 4; i++) {
  //   if (classes_map[i]) {
  //     lines_classes.push(classes_map[props.index[i]][3]);
  //   } else {
  //     lines_classes.push(" ");
  //   }
  // }
  // console.log(lines_classes);

  return (
    <div
      className="container note-sheet"
      ref={containerRef}
      style={{ position: "relative" }}
    >
      <div className="lines"></div>
      {props.clef === "g" && <div className="g-clef">𝄞</div>}
      {/* {props.clef === "f" && <div className="f-clef">𝄢</div>} */}
      {props.clef === "f" && (
        <div className="bass_clef">
          <img
            className="bass_clef"
            src="noun-bass-clef-501763.png"
            alt="Accolade"
          />
        </div>
      )}
      {classes[0]?.map((item, i) => {
        return (
          <NoteItem
            key={i}
            className={`${item}`}
            classes={item}
            lineClasses={lines_classes[0][i]}
            top={
              props.clef === "g"
                ? classes_map[0][i][2]
                : classes_map[0][i][2] - 60
            }
            left={classes_map[0][i][5] === "shiftRight" ? "32.5%" : "30%"}
          />
        );
      })}
      {classes[1]?.map((item, i) => {
        return (
          <NoteItem
            key={i}
            className={`${item}`}
            classes={item}
            lineClasses={lines_classes[1][i]}
            top={
              props.clef === "g"
                ? classes_map[1][i][2]
                : classes_map[1][i][2] - 60
            }
            left={classes_map[1][i][5] === "shiftRight" ? "82.5%" : "80%"}
          />
        );
      })}
      {classes[2]?.map((item, i) => {
        return (
          <NoteItem
            key={i}
            className={`${item}`}
            classes={item}
            lineClasses={lines_classes[2][i]}
            top={
              props.clef === "g"
                ? classes_map[2][i][2]
                : classes_map[2][i][2] - 60
            }
            left={classes_map[2][i][5] === "shiftRight" ? "132.5%" : "130%"}
          />
        );
      })}
      {classes[3]?.map((item, i) => {
        return (
          <NoteItem
            key={i}
            className={`${item}`}
            classes={item}
            lineClasses={lines_classes[3][i]}
            top={
              props.clef === "g"
                ? classes_map[3][i][2]
                : classes_map[3][i][2] - 60
            }
            left={classes_map[3][i][5] === "shiftRight" ? "182.5%" : "180%"}
          />
        );
      })}
      {/* <NoteItem
        className={`${classes[0]}`}
        classes={classes[0]}
        lineClasses={lines_classes[0]}
      />

      <NoteItem
        className={`${classes[1]}`}
        classes={classes[1]}
        lineClasses={lines_classes[1]}
      />

      <NoteItem
        className={`${classes[2]}`}
        classes={classes[2]}
        lineClasses={lines_classes[2]}
      />

      <NoteItem
        className={`${classes[3]}`}
        classes={classes[3]}
        lineClasses={lines_classes[3]}
      /> */}

      {/* <NoteItem className="test rotate" /> */}
      {/* {props.input && <Input input={props.input} />} */}
    </div>
  );
};

export default NoteSheet;
