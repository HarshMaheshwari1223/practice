
import React, { createContext, useState } from "react";
export const ColorContext = createContext();
function UseContextInfo({children}) {
    const [colors] = useState(["red","green"]);
  return (
    <ColorContext.Provider value = {{colors}}>
    <div style={{height:"80vh"}}>
    UseContextInfo
    {children}
    </div>
    </ColorContext.Provider>
  )
}

export default UseContextInfo