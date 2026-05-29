'use client'

import { useState } from "react";

export default function ButtonState() {
    let count = 0;

    function handleClick() {
        count = count + 1;
        
        console.log("count with normal varaible : ", count)
    }

    // sate
    let [stateCount, setStateCount] = useState<number>(0);
    function stateHandleClick(){
        stateCount = stateCount - 1;
        setStateCount(stateCount);
    }

    return (
        <>
            <button className="p-5 px-10 bg-red-500" onClick={handleClick}>
                Count: {count}
            </button>

            <button className="p-5 px-10 bg-green-500" onClick={stateHandleClick}>
                Count: {stateCount}
            </button>
        </>
    )

}