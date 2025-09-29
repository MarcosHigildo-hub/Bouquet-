import React from "react";
import Introduction from "./Introduction";
import FirstImg from "./FirstImg";
import Slidar from "./Slidar";

const Headline = () => {
    return (
        <div className="grid grid-cols-3 mt-0 mx-20 bg-[#FAFAFA] p-10 border-none rounded-xl h-[500px] place-items-center">
            <div>
                <Introduction / >
            </div>
            <div>
                <FirstImg />
            </div>
            <div>
                <Slidar />
            </div>
        </div>
    );
};

export default Headline;