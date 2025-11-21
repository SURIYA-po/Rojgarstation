import "../../css/bootstrap.min.css";
import "../../css/style.css";

const Counter = () => {
  return (
    <div className="container-fluid" style={{ backgroundColor: "#F5F5F5" }}>
      <div className="container">
        <div className="row text-center">
          <div className="col">
            <div className="counter">
              <i className="fa fa-code fa-2x" />
              <h2 className="timer count-title count-number">1000</h2>
              <p className="count-text ">Our Customer</p>
            </div>
          </div>
          <div className="col">
            <div className="counter">
              <i className="fa fa-coffee fa-2x" />
              <h2 className="timer count-title count-number">700</h2>
              <p className="count-text ">Happy Clients</p>
            </div>
          </div>
          <div className="col">
            <div className="counter">
              <i className="fa fa-lightbulb fa-2x" />
              <h2 className="timer count-title count-number">660</h2>
              <p className="count-text ">Project Complete</p>
            </div>
          </div>
          <div className="col">
            <div className="counter">
              <i className="fa fa-bug fa-2x" />
              <h2 className="timer count-title count-number">1200</h2>
              <p className="count-text ">Coffee With Clients</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Counter;
