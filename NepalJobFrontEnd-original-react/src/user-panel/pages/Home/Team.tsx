import "../../css/bootstrap.min.css";
import "../../css/style.css";
import aakash from "../../../assets/aakash.jpg";
import aman from "../../../assets/aman.jpg";
import pradep from "../../../assets/pradeep.jpg";
import ajay from "../../../assets/ajay.jpg";


const Team = () => {
  return (
    <div className="responsive-container-block container">
      {/* <p className="text-blk team-head-text">Our Team</p> */}
      {/* <div className="head_title "> */}
      <h2 className="text-blk team-head-text">Our Team</h2>
      {/* </div> */}



      <div className="responsive-container-block">


      <div className="responsive-cell-block wk-desk-2 wk-ipadp-4 wk-tab-6 wk-mobile-12 card-container">
          <div className="card">
            <div className="team-image-wrapper">
              <img className="team-member-image" src={ajay} />
            </div>
            <p className="text-blk name">Ajay magar</p>
            <p className="text-blk position">Chairman</p>

            <div className="social-icons">
              <a
                href="#"
                target="_blank"
              >
                <i className="fab fa-facebook facebook-icon"></i>
              </a>
              <a
                href="#"
                target="_blank"
              >
                <i className="fab fa-instagram facebook-icon"></i>
              </a>{" "}
            </div>
          </div>
        </div>





        <div className="responsive-cell-block wk-desk-2 wk-ipadp-4 wk-tab-6 wk-mobile-12 card-container">
          <div className="card">
            <div className="team-image-wrapper">
              <img className="team-member-image" src={aman} />
            </div>
            <p className="text-blk name">Aman Shah</p>
            <p className="text-blk position">Manager</p>
            {/* <p className="text-blk feature-text"></p> */}
            <div className="social-icons">
              <a
                href="https://www.facebook.com/adventureaman?mibextid=ZbWKwL"
                target="_blank"
              >
                <i className="fab fa-facebook facebook-icon"></i>
              </a>
              <a
                href="https://www.instagram.com/adventureaman?igsh=eXh0MDhocnRremh0 "
                target="_blank"
              >
                <i className="fab fa-instagram facebook-icon"></i>
              </a>
            </div>
          </div>
        </div>




        <div className="responsive-cell-block wk-desk-2 wk-ipadp-4 wk-tab-6 wk-mobile-12 card-container">
          <div className="card">
            <div className="team-image-wrapper">
              <img className="team-member-image" src={aakash} />
            </div>
            <p className="text-blk name">Aakash Subedi</p>
            <p className="text-blk position">Coordinator</p>

            <div className="social-icons">
              <a
                href="https://www.facebook.com/hunterboe.aakash?mibextid=ZbWKwL"
                target="_blank"
              >
                <i className="fab fa-facebook facebook-icon"></i>
              </a>
              <a
                href="https://www.instagram.com/aakashaakash023?igsh=MWR5NjJjZ3FvdW0yeg== "
                target="_blank"
              >
                <i className="fab fa-instagram facebook-icon"></i>
              </a>{" "}
            </div>
          </div>
        </div>
       
           

        <div className="responsive-cell-block wk-desk-2 wk-ipadp-4 wk-tab-6 wk-mobile-12 card-container">
          <div className="card">
            <div className="team-image-wrapper">
              <img className="team-member-image" src={pradep} />
            </div>
            <p className="text-blk name">Pradeep Shah</p>
            <p className="text-blk position">Advisor</p>
            {/* <p className="text-blk feature-text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p> */}
            <div className="social-icons">
              <a
                href="https://www.facebook.com/share/MTm2gvRQYWsbHmTH/?mibextid=qi2Omg"
                target="_blank"
              >
                <i className="fab fa-facebook facebook-icon"></i>
              </a>
              <a
                href="https://www.instagram.com/pradeep_sah7674?igsh=c2h2bmttbW9oM3Vp "
                target="_blank"
              >
                <i className="fab fa-instagram facebook-icon"></i>
              </a>{" "}


              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
