import { useEffect, useRef } from "react";

function StrictModeComponent() {
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      console.log("Componente montato per la prima volta");
      mounted.current = true;
    }
  }, []);

  return <h2>StrictMode Example</h2>;
}

export default StrictModeComponent;