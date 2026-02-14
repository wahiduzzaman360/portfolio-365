import React, { useEffect, useRef } from "react";
import pdf from "../pdf/Resume-zaman.pdf";
import hero from "./data/hero.json";
import Typed from "typed.js";



const Home = () => {

  const typedRef = useRef(null)

  useEffect(() => {
    const options = {
      strings: ["welcome to my profile", "my name is wahiduzzaman",
        "I'm full stack developer"],
      typeSpeed: 100,
      backSpeed: 100,
      loop: true
    }


    const typed = new Typed(typedRef.current, options)

    return () => {
      typed.destroy();
    }
  }, []);



  return (
    <div className="container home" id="home">
      <div className="left">
        <h1 ref={typedRef}></h1>
      </div>
      <div className="right">
        <div className="img">
          <img src={`/assets/${hero.imgSrc}`} alt="hero" />
          <a href={pdf} download="zaman.pdf" className="btn btn-outline-warning">
            Download Resume
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
