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
const FeatureSection = () => {
  return (
    <section id="projects">
      <div className="god">
  
  <div className="content">
    <div>
  <p className="f">Featured  Project</p>
  <h2 className="ex">Example Project</h2>
  </div>
  <p className="text">A web app for visualizing personalized Spotify data. View your<br></br>
top artists, top tracks, recently played tracks, and detailed audio<br></br>
information about each track. Create and save new playlists of
recommended <br></br> tracks based on your existing playlists and more.</p>
</div>
          <img src={Mask} alt="Mask" className="Mask"/>
          <h1>hello</h1>
          </div>
          
<img src={Gradient} alt="Gradient" className="Gradient3" />
<table className="fat7i">
  <tr>
    <td><img src={Icon} alt="Icon1"/></td>

    
    




    <td><img src={Icon} alt="Icon2"/></td>
  </tr>
</table>


 


    </section>
  );

 
};

export default FeatureSection;