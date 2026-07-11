import React from "react";

function MultiButton() {
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    console.log(event.currentTarget.name);
  };

  return (
    <div>
      <button name="one" onClick={handleClick}>
        One
      </button>

      <button name="two" onClick={handleClick}>
        Two
      </button>

      <button name="three" onClick={handleClick}>
        Three
      </button>
    </div>
  );
}

export default MultiButton;