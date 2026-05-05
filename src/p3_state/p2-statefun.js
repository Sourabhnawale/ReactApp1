import React, { useState } from "react";

function P2StateFun() {

    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)

    return (
        <>
            <h1>State with Functional Component</h1>
            <h4>Count : {count} </h4>
            <button className="btn btn-success" onClick={increment}>Increment</button>
            <button className="btn btn-danger" onClick={decrement}>Decrement</button>
        </>
    );
}

export default P2StateFun