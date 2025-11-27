import React, { useContext } from "react";
import { ColorContext } from "./UseContextInfo";
import B from "./B";

function A() {
  const { colors } = useContext(ColorContext);

  return (
    <div>
      <h3 style={{ color: colors[0] }}>A Component (Red Text)</h3>
      <B />
    </div>
  );
}

export default A;
