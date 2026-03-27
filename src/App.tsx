import { useEffect, useState } from "react";
import "./App.css";
import { motion } from "motion/react";

function App() {
  const [positions, setPositions] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const savedPositions = localStorage.getItem("draggedPosition");
    if (savedPositions) {
      setPositions(JSON.parse(savedPositions));
    }
  }, []);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent,
    info: { point: { x: number; y: number } },
  ) => {
    const newPos = { x: info.point.x, y: info.point.y };
    setPositions(newPos);
    localStorage.setItem("draggedPosition", JSON.stringify(newPos));
    console.log("X ღერძის კოორდინატები", info.point.x);
    console.log("Y ღერძის კოორდინატები", info.point.y);
  };

  return (
    <>
      <motion.h1
        drag
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        animate={{ x: positions.x, y: positions.y }}
        initial={{ x: positions.x, y: positions.y }}
      >
        Hello
      </motion.h1>
    </>
  );
}

export default App;
