import "./styles/Career.css";
import { config } from "../config";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> education
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {config.education.map((edu, index) => {
            const isPresent = edu.period.includes("Present");
            const year = isPresent
              ? "NOW"
              : edu.period.includes("-")
              ? edu.period.split(" - ")[1]
              : edu.period;

            return (
              <div key={index} className="career-info-box">
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{edu.degree}</h4>
                    <h5>{edu.institution}</h5>
                  </div>
                  <h3>{year}</h3>
                </div>

                {edu.description && <p>{edu.description}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Career;
