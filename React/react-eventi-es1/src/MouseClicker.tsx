import React from "react";

function MouseClicker() {
  const handleButtonClick = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    console.log((event.target as HTMLElement).getAttribute("name"));
  };

  const handleImageClick = (
    event: React.MouseEvent<HTMLImageElement>
  ) => {
    console.log(event.currentTarget.src);

    // Per il punto 4
    event.stopPropagation();
  };

  return (
    <div>
      <button name="one" onClick={handleButtonClick}>
        <img
          src="https://picsum.photos/200"
          alt="example"
          onClick={handleImageClick}
        />
      </button>
    </div>
  );
}

export default MouseClicker;