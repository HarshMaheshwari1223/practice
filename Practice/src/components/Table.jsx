import React from 'react';

function Table({ number = 2 }) {
  return (
    <div className="container mt-5">
      <h2>Multiplication Table of {number}</h2>
      <table className="table table-bordered table-striped w-50">
        <tbody>
          {[...Array(10)].map((_, i) => {
            const multiplier = i + 1;
            const result = number * multiplier;
            return (
              <tr key={i}>
                <td>{number}</td>
                <td>x</td>
                <td>{multiplier}</td>
                <td>=</td>
                <td>{result}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}


export default Table;
