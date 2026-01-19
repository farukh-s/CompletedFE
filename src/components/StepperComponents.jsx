import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Switch } from "@mui/material";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import { addResumeAPI } from "../services/AllApi";
import Swal from "sweetalert2";

const StepperComponents = ({
  resumeData,
  setResumeData,
  setIsFinishClicked,
}) => {
  console.log(resumeData);
  const steps = [
    "Basic Information",
    "Contact Details",
    "Education Details",
    "Work Experience",
    "Skills & Certifications",
    "Summary & Submit",
  ];
  const [skillInput, setSkillInput] = React.useState("");

  const skillSugg = ["React", " Node", "Express", "MongoDB"];

  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const onaddSkill = (skill) => {
    if (resumeData.skills.includes(skill)) {
      alert("Skill is already added");
    } else {
      setResumeData({ ...resumeData, skills: [...resumeData.skills, skill] });
    }
  };

  const handleFinishClick = async () => {
    try {
      console.log(resumeData);
      if (
        resumeData.fullName == "" ||
        resumeData.jobTitle == "" ||
        resumeData.jobLocation == "" ||
        resumeData.email == "" ||
        resumeData.phNo == "" ||
        resumeData.gitLink == "" ||
        resumeData.linkedinLink == "" ||
        resumeData.portfolioLink == "" ||
        resumeData.courseName == "" ||
        resumeData.collageName == "" ||
        resumeData.university == "" ||
        resumeData.yop == "" ||
        resumeData.jobName == "" ||
        resumeData.companyName == "" ||
        resumeData.companyLocation == "" ||
        resumeData.jobDuration == "" ||
        resumeData.skills == [] ||
        resumeData.summary == ""
      ) {
        Swal.fire({
          title: "Failed!",
          text: "Something went wrong",
          icon: "error",
        });
      } else {
        let apiResponse = await addResumeAPI(resumeData);
        if (apiResponse.status == 201) {
          Swal.fire({
            title: "Success",
            text: "Successfully added new Resume",
            icon: "success",
          });

          setIsFinishClicked(true);

          setTimeout(() => {
            setResumeData({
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
            setIsFinishClicked(false);
          }, 2000);

          setActiveStep(0);
        } else {
          Swal.fire({
            title: "Failed!",
            text: "Something went wrong",
            icon: "error",
          });
        }
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        title: "Failed!",
        text: "Something went wrong",
        icon: "error",
      });
    }
  };

  const rederForm = () => {
    switch (activeStep) {
      case 0:
        return (
          <Box>
            <Typography variant="h4"> Personal Details</Typography>
            <TextField
              // not getting key value pair, only get value,
              // onChange={(e)=>setResumeData(e.target.value)}
              // props vazhi resumeData ye pass cheythathum spread cheyth yedukkan ullathukond ayirunnu.
              onChange={(e) =>
                setResumeData({ ...resumeData, fullName: e.target.value })
              }
              // initial value kodukkan veendi
              value={resumeData.fullName}
              className="w-100"
              id="standard-basic"
              label="Full Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, jobTitle: e.target.value })
              }
              value={resumeData.jobTitle}
              className="w-100"
              id="standard-basic"
              label="Job Title"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, jobLocation: e.target.value })
              }
              value={resumeData.jobLocation}
              className="w-100"
              id="standard-basic"
              label="Location"
              variant="standard"
            />
          </Box>
        );
      case 1:
        return (
          <Box>
            <Typography variant="h4"> Contact Details</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, email: e.target.value })
              }
              value={resumeData.email}
              className="w-100"
              id="standard-basic"
              label="Email"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, phNo: e.target.value })
              }
              value={resumeData.phNo}
              className="w-100"
              id="standard-basic"
              label="Phone Number"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, gitLink: e.target.value })
              }
              value={resumeData.gitLink}
              className="w-100"
              id="standard-basic"
              label="GitHub Profile Link"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, linkedinLink: e.target.value })
              }
              value={resumeData.linkedinLink}
              className="w-100"
              id="standard-basic"
              label="Linkedin Profile Link"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, portfolioLink: e.target.value })
              }
              value={resumeData.portfolioLink}
              className="w-100"
              id="standard-basic"
              label="Portfolio Link"
              variant="standard"
            />
          </Box>
        );
      case 2:
        return (
          <Box>
            <Typography variant="h4"> Education Details</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, courseName: e.target.value })
              }
              value={resumeData.courseName}
              className="w-100"
              id="standard-basic"
              label="Course Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, collageName: e.target.value })
              }
              value={resumeData.collageName}
              className="w-100"
              id="standard-basic"
              label="Collage Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, university: e.target.value })
              }
              value={resumeData.university}
              className="w-100"
              id="standard-basic"
              label="Universtiy"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, yop: e.target.value })
              }
              value={resumeData.yop}
              className="w-100"
              id="standard-basic"
              label="Year Of Passout"
              variant="standard"
            />
          </Box>
        );
      case 3:
        return (
          <Box>
            <Typography variant="h4"> Work Details</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, jobName: e.target.value })
              }
              value={resumeData.jobName}
              className="w-100"
              id="standard-basic"
              label="Job Or InternShip"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, companyName: e.target.value })
              }
              value={resumeData.companyName}
              className="w-100"
              id="standard-basic"
              label="Company Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({
                  ...resumeData,
                  companyLocation: e.target.value,
                })
              }
              value={resumeData.companyLocation}
              className="w-100"
              id="standard-basic"
              label="Location"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, jobDuration: e.target.value })
              }
              value={resumeData.jobDuration}
              className="w-100"
              id="standard-basic"
              label="Duration"
              variant="standard"
            />
          </Box>
        );
      case 4:
        return (
          <Box>
            <Typography variant="h4"> Skills</Typography>
            <TextField
              onChange={(e) => setSkillInput(e.target.value)}
              className="w-100"
              id="standard-basic"
              label="Skill"
              variant="standard"
            />
            <Button onClick={() => onaddSkill(skillInput)} variant="contained">
              Add Skill
            </Button>
            <Typography variant="h5">Suggestion :</Typography>
            <Box>
              {skillSugg.map((eachsugg) => (
                <Button
                  onClick={() => onaddSkill(eachsugg)}
                  className="me-2"
                  variant="outlined"
                >
                  {eachsugg}
                </Button>
              ))}
            </Box>
          </Box>
        );
      case 5:
        return (
          <Box>
            <Typography variant="h4"> Personal Summary</Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, summary: e.target.value })
              }
              value={resumeData.summary}
              className="w-100 mt-5"
              id="standard-multiline-static"
              label="Write Short Summary of Your Self"
              multiline
              rows={4}
              defaultValue="I'm a passionate full-stack developer with hands-on experience in React,Node ..."
              variant="standard"
            />
          </Box>
        );
      default:
        break;
    }
  };

  return (
    <Container sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {rederForm()}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? (
                <Button onClick={handleFinishClick}>Finish</Button>
              ) : (
                <Button>Next</Button>
              )}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Container>
  );
};

export default StepperComponents;
