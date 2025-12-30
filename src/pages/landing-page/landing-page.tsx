import { useEffect, useRef, useState } from "react";
import "./landing-page.scss";
import { useNavigate } from "react-router-dom";

function Landing() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const navigate =useNavigate()
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // optional: animate only once
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);
  return (
    <div className="landing-page-wrapper">
      <div className="header">
        <div className="header-logo">Day 01</div>
      </div>

      <div className="title">
        <h1>
          A place to keep <span>your</span> private stories
        </h1>
      </div>

      <div className="cards-wrapper">
        <div className="card-1"></div>
        <div className="card-2"></div>
        <div className="card-3"></div>
        <div className="card-4"></div>
        <div className="card-5"></div>
        <div className="card-6"></div>
        <div className="card-7"></div>
      </div>

      <div className="tag-line">
        <div className="tag">
          You can make your own memories that last forever
        </div>
        <div className="start"   onClick={()=>{navigate("/login")}} >Start Now</div>
      </div>

      <div className="second-section">
        <div className="second-section-title">
          Keep every story, day trip and many more with ease and share with only
          closed people
        </div>
        <div className="second-section-desc">
          You can make your own memories that last forever, In this world of
          public life somewhere we have to keep some trips personal
        </div>
        <div className="start" onClick={() => { navigate("/login") }}>Start Now</div>

        <div className="section-card-wrapper" ref={ref}>
          <div className={`${isVisible ? "section-card-1" : ""}`}></div>
          <div className={`${isVisible ? "section-card-2" : ""}`}></div>
          <div className={`${isVisible ? "section-card-3" : ""}`}></div>
          <div className={`${isVisible ? "section-card-4" : ""}`}></div>
          <div className={`${isVisible ? "section-card-5" : ""}`}></div>
          <div className="section-card-6"></div>
          <div className="section-card-7"></div>
        </div>
      </div>

      <div className="third-section">
        <div className="third-section-title">
          So, why to wait? Start creating every day remeberable{" "}
        </div>
        <div className="third-section-desc">Start day 01</div>
      </div>

      <div
        className="section-third"
        // style={{ height: "800px", background: "purple" }}
      >
        <div className="first-set-imgs">
          {Array.from({ length: 8 }, (_, i: number) => {
            return <div className={`first-set-img-${i + 1}`}></div>;
          })}
        </div>
        <div className="first-set-imgs">
          {Array.from({ length: 8 }, (_, i: number) => {
            return <div className={`first-set-img-${i + 1}`}></div>;
          })}
        </div>
        {/* <div></div>
        <div>
          <div></div>
        </div> */}
      </div>
    </div>
  );
}

export default Landing;
