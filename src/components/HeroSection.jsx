import { useEffect, useRef } from "react";
import gsap from "gsap";



import Arrow from "../assets/Arrow.png";
import Ellipse from "../assets/Ellipse.png";
import ilyes from "../assets/ilyes.png";
import Gradient from "../assets/Gradient.png";
import Designation from "../assets/Designation.png";
import Experience1 from "../assets/Experience1.png";
import Experience2 from "../assets/Experience2.png";
import Experience3 from "../assets/Experience3.png";
import Experience4 from "../assets/Experience4.png";
import Skills from "../assets/Skills.png";
import featured from "../assets/featured.png";
import card from "../assets/card.png";
import Mask from "../assets/Mask.png";
import Icon from "../assets/icon.png";
import google from "../assets/google.png";





const HeroSection = () => {
  const skillsRef = useRef(null);

  useEffect(() => {
    gsap.to(skillsRef.current, {
      scale: 2,
      rotation: 360,
      fill: "yellow",
      duration: 3
      
    });

    
  }, []);
  return (
    <section id="about" className="p1">

      <div className="top">
        <img src={Arrow} alt="Arrow" className="Arrow" />
    
        <div className="hello">
          Hello! I Am <span>ILyes zaara</span>
        </div>
      </div>

      <div className="image-wrapper">
        <img src={Gradient} alt="Gradient" className="Gradient" />
        <img src={ilyes} alt="ilyes" className="ilyes" />
      </div>

      <div className="ksou7">

        <div className="t1">A Designer who</div>

        <div className="t2">
        Judges a book <br></br>by its <span>cover</span> ...
        </div>

        <div className="t3">Because if the cover does not impress you what else can?</div>

      </div>

      <img src={Ellipse} alt="Ellipse" className="Ellipse" />
    <div className="software">
      <div className="t4">I'm a Software Engineer.|</div>

      <img src={Designation} alt="Designation" className="Designation" />

      <div className="t5">A self-taught UI/UX designer, functioning in the industry for 3+ years now.<br></br>
I     make meaningful and delightful digital products that create an equilibrium<br></br>
      between user needs and business goals.</div>
</div>
      <div className="t6">Work Experience</div>

      <img src={Gradient} alt="Gradient" className="Gradient2" />

      <table className="tables">
        <tr>
          <td><img src={Experience1} alt="Gradient" className="Experience1"/></td>
          <td><img src={Experience3} alt="Gradient" className="Experience3"/></td>
        </tr>

        <tr>
          <td><img src={Experience2} alt="Gradient" className="Experience2"/></td>
          <td><img src={Experience4} alt="Gradient" className="Experience4"/></td>
        </tr>
      </table>

      <img
      ref={skillsRef}
      src={Skills}
      alt="Skills"
      className="Skills"
      />
      <img src={Gradient} alt="Gradient" className="Gradient3" />


</section>
  );
};

export default HeroSection;