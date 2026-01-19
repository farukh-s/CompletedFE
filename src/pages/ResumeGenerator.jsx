import React from "react";
import "./ResumeGenerator.css";
import { Typography } from "@mui/material";
import { IoMdDocument } from "react-icons/io";
import { HiDocumentArrowDown } from "react-icons/hi2";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";

const ResumeGenerator = () => {
  return (
    <div id="rsbPage">
      <div id="jobPage" className="text-center my-5 ">
        <Typography variant="h4" className="fw-semibold">
          Create a job-winning Resume in minutes
        </Typography>
      </div>

      <div id="resumbox" className="d-flex justify-content-evenly  ">
        <div
          id="Sbox"
          className="d-flex flex-column justify-content-center align-items-center gap-2 text-center"
        >
          <Typography variant="h4">
            <IoMdDocument className="docIconA" />
          </Typography>
          <Typography variant="h6">Add Your Information</Typography>
          <Typography variant="p" className="para">
            Add pre-written examples to each <br /> section
          </Typography>
          <Typography variant="h6">Step 1</Typography>
        </div>
        <div
          id="Dbox"
          className="d-flex justify-content-center flex-column align-items-center gap-2 "
        >
          <Typography variant="h4">
            <HiDocumentArrowDown className="docIconB" />
          </Typography>
          <Typography variant="h6">Download Your Resume</Typography>
          <Typography variant="p" className="para">
            Download and start applying
          </Typography>
          <Typography variant="h6">Step 2</Typography>
        </div>
      </div>
      <div className="text-center my-5">
        <Link to={"/form"} className="btn btn-success p-2 fs-6 fw-semibold">
          LET'S START
        </Link>
      </div>
    </div>
  );
};

export default ResumeGenerator;
