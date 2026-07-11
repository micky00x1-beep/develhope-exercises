import { useEffect, useRef, useState } from "react";

interface CounterProps {
  initialValue: number;
}

function Counter({ initialValue }: CounterProps) {
  const [counter, setCounter] = useState(initialValue);

  const directionRef = useRef("");
  const previousDirection = useRef("");

  useEffect(() => {
    if (counter > initialValue) {
      directionRef.current = "up";
    } else if (counter < initialValue) {
      directionRef.current = "down";
    } else {
      directionRef.current = "";
    }

    if (directionRef.current !== previousDirection.current) {
      console.log(directionRef.current);
      previousDirection.current = directionRef.current;
    }
  }, [counter, initialValue]);

  return (
    <div>
      <h2>{counter}</h2>

      <button onClick={() => setCounter(counter + 1)}>
        +
      </button>

      <button onClick={() => setCounter(counter - 1)}>
        -
      </button>

      <button onClick={() => setCounter(initialValue)}>
        Reset
      </button>
    </div>
  );
}

export default Counter;