import React from "react";
import "./Home.css";
import { IoDocumentOutline } from "react-icons/io5";
import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <div id="mBox">
        <section
          id="boxBg"
          className="d-flex justify-content-center align-items-center"
        >
          <div className="box">
            {/* component attribute use cheyyunnath SEO score plus cheyyn -  h4 convet to h1 - design no change*/}
            <Typography
              className="text-light mt-5 "
              variant="h4"
              component={"h1"}
            >
              Design to get hired. <IoDocumentOutline />{" "}
            </Typography>
            <Typography className="mt-4 mb-5" variant="h4" component={"h1"}>
              Your Skills, your story, your next job -all in one{" "}
            </Typography>
            <Link to={"/resumeGen"} className="btn btn-dark p-3">
              Make Your Resume
            </Link>
          </div>
        </section>
            </div>  
        <div id="boxTool">
          <Typography className="text-center" variant="h3">
            Tools
          </Typography>
          <div id="boxContent" className="d-flex justify-content-between">
            <div id="text">
              <Typography variant="h3">Resume</Typography>
              <Typography variant="h5">
                Create unlimited new resumes and easily edith them afterwards.{" "}
              </Typography>{" "}
              <br />
              <Typography variant="h3">Cover Letters</Typography>
              <Typography variant="h5">
                Easily write professional cover letters.{" "}
              </Typography>{" "}
              <br />
              <Typography variant="h3">Jobs</Typography>
              <Typography variant="h5">
                Automatically recive new and relevant job postings.{" "}
              </Typography>{" "}
              <br />
              <Typography variant="h3">Applications</Typography>
              <Typography variant="h5">
                Effortlessly manage and track your job applications in an
                organized manner.{" "}
              </Typography>
            </div>
            <div id="imgcover">
              {" "}
              <img
                height={"800"}
                src="https://cdn-images.zety.com/images/zety/landings/builder/resume-builder-jumbotron-image@3x.png"
                alt=""
              />
            </div>
          </div>
        </div>
        <div id="secondimg"></div>
        <div id="textimgBox">
          <div
            id="para"
            className="d-flex flex-column align-items-center text-start gap-4"
          >
            <Typography variant="h3">
              Trusted by professionals worldwide.
            </Typography>
            <Typography variant="p">
              At LiveCareer. we don't just help you create r`esume`s- we help
              you land the job. <br /> Wheateher youre a seasoned professional
              or just starting out, our tools are designed to <br /> get
              results. <br />
              in fact, users who used Live Career reported getting hired an
              average of 48 days faster <br />
              join thoudands of job-seekers who've fast-tracked their careers
              with a r`esum`e that truly <br />
              stands out.
            </Typography>
          </div>
          <div
            id="imges"
            className="d-flex flex-column justify-content-center "
          >
            <div className="row">
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                  alt=""
                />{" "}
              </div>
              <div className="col">
                {" "}
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                  alt=""
                />
              </div>
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt=""
                />
              </div>
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt=""
                />
              </div>
            </div>
            <div className="row">
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                  alt=""
                />{" "}
              </div>
              <div className="col">
                {" "}
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                  alt=""
                />
              </div>
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt=""
                />
              </div>
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt=""
                />
              </div>
            </div>
            <div className="row">
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png"
                  alt=""
                />{" "}
              </div>
              <div className="col">
                {" "}
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png"
                  alt=""
                />
              </div>
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt=""
                />
              </div>
              <div className="col">
                <img
                  src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>  

  );
};

export default Home;
