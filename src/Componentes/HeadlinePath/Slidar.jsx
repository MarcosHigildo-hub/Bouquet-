import React from "react";
import Buque1 from "/img/Buque1.jpg";
import Buque2 from "/img/Buque5.jpg";
import Buque3 from "/img/Buque2.jpg";
import Buque4 from "/img/Buque6.jpg";
import Buque5 from "/img/Buque8.jpg";
import Buque6 from "/img/Buque11.jpg";
import Carousel from "./Carousel";

function Slidar() {
    const ImgSlidar = [Buque1, Buque2, Buque3, Buque4, Buque5, Buque6, Buque1];
    return (
        <>
        <div>
            <Carousel>
                {ImgSlidar.map((s,i)=>(
                    <img src={s} key={i} alt="Buques"/>
                ))}
            </Carousel>
            
        </div>
        </>

    );
};

export default Slidar;