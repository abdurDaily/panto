import React from 'react';
import image from "../../image/hero.png";


const Hero = () => {
    return (
        <section
            style={{
                backgroundImage: `url(${image})`,
            }}
        >
            <h1>hero</h1>
        </section>
    );
};

export default Hero;