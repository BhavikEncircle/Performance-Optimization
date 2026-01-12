import React from "react";

const Sum = React.memo(({ number }) => {
  console.log("Sum Component Rendered");

  const calculateSum = () => {
    let sum = 0;

    for (let i = 1; i <= number; i++) {
      sum += i;
    }
    return sum;
  };
  const total = calculateSum();
  return (
    <div className="border w-6xl flex flex-col items-center">
      <h2 className="text-2xl font-bold mt-5">Sum Component</h2>
      <br />
      <h2 className="font-semibold text-2xl">Sum is : {total}</h2>
      <br />
      <p className="text-xl">
        <span className="font-semibold">Note</span> : The Sum component is
        rendered.
      </p>
    </div>
  );
});

export default Sum;
