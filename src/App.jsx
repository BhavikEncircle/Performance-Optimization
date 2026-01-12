import React, { useCallback, useMemo } from "react";
import { useState } from "react";
import Sum from "./Sum";

const App = () => {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(100000);

  console.log("Main component - (Counter) Rendered");

  const prime = useMemo(() => {
    let total = 0;

    if (total > 1) total++;

    for (let i = 2; i <= number; i++) {
      total++;
      for (let j = 2; j <= i / 2; j++) {
        if (i % j === 0) {
          total--;
          break;
        }
      }
    }
    return total;
  }, [number]);

  const handleClick = useCallback(() => {
    console.log("Button Clicked", count);
  }, [count]);
  return (
    <div className="flex flex-col items-center py-5 bg-gray-800 text-white h-screen">
      <h2 className="text-3xl font-bold">
        Performace Optimization using Memoization Techniques.
      </h2>
      <br />
      <p className="text-xl">
        Check the Console to see the performance differences.
      </p>
      <br />
      <div className="border border-fuchsia-600 w-7xl h-auto flex flex-col items-center ">
        <h2 className="text-2xl font-bold mt-5">Main Component</h2>
        <br />
        <h2 className="font-semibold text-2xl">Counter value : {count}</h2>
        <br />
        <button
          className="bg-black p-3 rounded font-bold"
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>
        <p className="text-xl">
          <span className="font-semibold">Note</span> : The counter component is
          rendered.
        </p>

        <br />

        <br />
        <h2>Your current number is : {number}</h2>
        <button
          className="bg-black p-3 rounded font-bold"
          onClick={() => setNumber(number + 100000)}
        >
          Increment Number
        </button>
        <br />
        <Sum number={number} />
        <br />
        <h2 className="text-2xl font-bold">
          Total Prime numbers are : {prime}
        </h2>
        <br />
      </div>
      <br />
      <button className="bg-black p-3 rounded font-bold" onClick={handleClick}>
        Click me
      </button>
    </div>
  );
};

export default App;
