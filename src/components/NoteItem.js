const NoteItem = (props) => {
  const style = {
    position: "absolute",
    transform: "translate(-50%,-50%)",
    fontSize: "var(--note-size-px)", // اندازهٔ نتی که NoteSheet تنظیم می‌کند
    lineHeight: 1,
    pointerEvents: "none",
  };

  //   const r = document.querySelector(":root");
  //   const cs = getComputedStyle(r);
  //   const top = cs.getPropertyValue(`--code_${props.linePlace}`);
  //   r.style.setProperty(`--top-${props.linePlace}`, `${top}`);.
  // console.log(props.classes);
  // const preClass = props.classes.split(" ")[0];
  // const class_num = preClass === "no" ? "no" : preClass.slice(0, -1);
  // console.log(props.className);
  const class_num = props.classes.split(" ")[0];
  // console.log(class_num);
  // console.log(props.top);
  // console.log(+props.top >= 10);
  return (
    <>
      <div
        className={`lines_t_container ${props.lineClasses} ${class_num} ${class_num}-container`}
        style={style}
      >
        <div className={`lines_t`}></div>
        <div
          className={`container_s ${class_num}-container`}
          style={{
            top: `calc(var(--height-custom) * (0.185 + (${+props.top} / 200)))`,
            left: `${props.left}`,
          }}
        ></div>
      </div>
      <div
        className={`note-eighth ${props.className} ${
          +props.top > 5 ? "rotate" : ""
        }`}
        style={{
          top: `calc(var(--height-custom) * (0.185 + (${
            +props.top !== " " ? +props.top : 500
          } / 200)))`,
          left: `${props.left}`,
        }}
      >
        ♩
      </div>
      {/* <div className={`note-eighth ${props.className}`}>♪</div> */}
      {/* <div className={`note-eighth ${props.className}`}>♫</div> */}
    </>
  );
};
export default NoteItem;
