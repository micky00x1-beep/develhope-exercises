import { useEffect, useRef } from "react";

function FocusableInput() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Scrivi qui..."
    />
  );
}

export default FocusableInput;