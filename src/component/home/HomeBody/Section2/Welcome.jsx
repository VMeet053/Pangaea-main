import React, { useEffect, useRef } from "react";
import "./Welcome.css";
import "../../../../index.css";
import { useSiteContent } from "../../../../cms/SiteContent";

const Welcome = () => {
  const { welcome } = useSiteContent("home");
  const boxRef = useRef(null);

  useEffect(() => {
    const boxElement = boxRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      },
      {
        threshold: 0.9,
      },
    );

    if (boxElement) {
      observer.observe(boxElement);
    }

    return () => {
      if (boxElement) observer.unobserve(boxElement);
    };
  }, []);

  return (
    <div className="layout-wrapper">
      <div className="scroll-area">
        <div className="outer-glass">
          <div className="glass-box" ref={boxRef}>
            <h1 className="welcome-h1">{welcome.title}</h1>
            <p className="sub-text">{welcome.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
