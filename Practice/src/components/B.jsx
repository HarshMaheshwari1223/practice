import React, { useContext } from "react";
import { ColorContext } from "./UseContextInfo";
import C from "./C";

function B() {
  const { colors } = useContext(ColorContext);

  return (
    <div>
      <h3 style={{ color: colors[0] }}>B Component (Red Text)</h3>
      <h3 style={{ color: colors[1] }}>B Component (Green Text)</h3>
      <C />
    </div>
  );
}

export default B;
