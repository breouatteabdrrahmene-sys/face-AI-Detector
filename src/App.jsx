import React, { useState } from "react";
import Splash from "./pages/Splash";
import Scanner from "./pages/Scanner";
function App() {
  const [started, setStarted] = useState(false);

  return (
    <>
      {!started ? (
        <Splash onStart={() => setStarted(true)} />
      ) : (
         <Scanner />
        
      )}
    </>
  );
}

export default App;