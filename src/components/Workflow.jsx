import card from "../assets/card.png";
import Mask from "../assets/Mask.png";
import Icon from "../assets/icon.png";
import google from "../assets/google.png";
import Gradient from "../assets/Gradient.png";


const Workflow = () => {
  return (
    <section id="projects">
    <div className="god2">
      
      <div className="content2">
        <div>
      <p className="f2">Featured  Project</p>
      <h2 className="ex2">Example Project</h2>
      </div>
      <p className="text2">A web app for visualizing personalized Spotify data. View your<br></br>
    top artists, top tracks, recently played tracks, and detailed audio<br></br>
    information about each track. Create and save new playlists of
    recommended <br></br> tracks based on your existing playlists and more.</p>
    </div>
              <img src={Mask} alt="Mask" className="Mask2"/>
              </div>

      <table className="fat7i2">
      <tr>
        <td><img src={Icon} alt="Icon1"/></td>
        <td><img src={Icon} alt="Icon2"/></td>
      </tr>
    </table>
    <img src={Gradient} alt="Gradient" className="Gradient4" />
    </section>
    );

 
};
export default Workflow;
















