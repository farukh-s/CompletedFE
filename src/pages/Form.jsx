import React, { useState } from "react";
import StepperComponents from "../components/StepperComponents";
import Preview from "../components/Preview";

const Form = () => {
  const [isFinishClicked, setIsFinishClicked] = useState(false);
  const [resumeData, setResumeData] = useState({
    fullName: "",
    jobTitle: "",
    jobLocation: "",
    email: "",
    phNo: "",
    gitLink: "",
    linkedinLink: "",
    portfolioLink: "",
    courseName: "",
    collageName: "",
    university: "",
    yop: "",
    jobName: "",
    companyName: "",
    companyLocation: "",
    jobDuration: "",
    skills: [],
    summary: "",
  });

  return (
    <>
      <div className="row mt-5">
        <div className="col-md-6">
          <StepperComponents
            resumeData={resumeData}
            setResumeData={setResumeData}
            setIsFinishClicked={setIsFinishClicked}
          />
        </div>
        <div className="col-md-6">
          <Preview resumeData={resumeData} isFinishClicked={isFinishClicked} />
        </div>
      </div>
    </>
  );
};

export default Form;
