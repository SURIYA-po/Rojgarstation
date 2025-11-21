import "../../css/bootstrap.min.css";
import "../../css/style.css";
const WhyUs = () => {
  return (
    <>
      {/* Why us */}
      <section id="why_us">
        <div className="container text-center">
          <div
            className="row"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div className="col-md-8 col-md-offset-2">
              <div className="head_title">
                <h2>WHY CHOOSE US?</h2>
                <p>
                  Choose us for our unparalleled expertise, personalized
                  approach, and unwavering dedication to your success. With a
                  commitment to excellence, we deliver exceptional service and
                  tangible results, ensuring your satisfaction.
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-3 col-sm-6">
              <div className="why_us_item">
                <span className="fa fa-leaf" />
                <h4>We deliver quality</h4>
                <p>
                  We prioritize quality, ensuring excellence in every
                  interaction, placement, and recommendation, exceeding
                  expectations and leaving a lasting impression.
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="why_us_item">
                <span className="fa fa-futbol" />
                <h4>Always on time</h4>
                <p>
                  Punctuality is paramount, guaranteeing timely delivery,
                  meeting deadlines, and fulfilling promises promptly, ensuring
                  reliability and efficiency.
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="why_us_item">
                <span className="fa fa-users" />
                <h4>We are pasionate</h4>
                <p>
                  Passion drives our work, igniting enthusiasm, embracing
                  challenges, and making a meaningful impact in every project we
                  undertake.
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="why_us_item">
                <span className="fa fa-chart-line" />
                <h4>Professional Services</h4>
                <p>
                  Our professionalism sets us apart, offering expert insight,
                  personalized services, and unwavering commitment to
                  excellence, ensuring a seamless hiring journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Why us end */}
    </>
  );
};

export default WhyUs;
