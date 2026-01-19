import { FaDownload } from "react-icons/fa";

import {
  Box,
  Button,
  Container,
  Divider,
  Paper,
  Typography,
} from "@mui/material";
import React, { useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const Preview = ({ resumeData, isFinishClicked, isFromHistory }) => {
  const onDownloadClick = async () => {
    console.log(resumeData);

    useEffect(() => {
      if (isFinishClicked) {
        onDownloadClick();
      }
    }, [isFinishClicked]);
    // get the paper element using dom method
    let element = document.getElementById(
      resumeData.id ? resumeData.id : "paperEL",
    );
    // create a canvas (image) of that element, htmlcanvas returns a promise so handle it
    // with async await - scale 2 is for increasing the resolution of the image
    let canvas = await html2canvas(element, { scale: 2 });
    //  convert that image into base 64 png
    let imageData = canvas.toDataURL("image/png");
    console.log(imageData);
    // 'a4', 'mm', 'pdf'
    // p - potrate
    let pdf = new jsPDF("p", "mm", "a4");

    let pdfWidth = pdf.internal.pageSize.getWidth();
    let pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    // imageData, imagetype , mx, my , width , height
    pdf.addImage(imageData, "png", 0, 0, pdfWidth, pdfHeight);

    pdf.save("resume.pdf");
  };
  return (
    <>
      <Container>
        <Box>
          {isFinishClicked && (
            <button onClick={onDownloadClick} className="btn">
              <FaDownload /> Download Resume
            </button>
          )}
          {isFromHistory && (
            <button onClick={onDownloadClick} className="btn">
              <FaDownload /> Download Resume
            </button>
          )}
        </Box>
        <Paper
          id={resumeData.id ? resumeData.id : "paperEL"}
          className="p-5 text-center"
          elevation={24}
        >
          <Typography variant="h5">{resumeData.fullName}</Typography>
          <Typography className="mt-2" color="blue">
            {resumeData.jobTitle}
          </Typography>
          <Typography className="mt-2">
            {resumeData.phNo} | {resumeData.email} | {resumeData.jobLocation}
          </Typography>
          <Typography className="mt-2">
            <a href={resumeData.gitLink} target="_blank">
              {resumeData.gitLink}
            </a>{" "}
            |{" "}
            <a href={resumeData.linkedinLink} target="_blank">
              {resumeData.linkedinLink}
            </a>
            |{" "}
            <a href={resumeData.portfolioLink} target="_blank">
              {resumeData.portfolioLink}
            </a>
          </Typography>
          <Divider className="mt-3">
            <Typography className="mt-2" variant="h6">
              Summary
            </Typography>
          </Divider>
          <Typography>{resumeData.summary}</Typography>
          <Divider className="mt-3">
            <Typography className="mt-2">Education</Typography>
          </Divider>
          <Typography className="mt-2" variant="h6">
            {resumeData.courseName}
          </Typography>
          <Typography className="mt-2">
            {resumeData.collageName} | {resumeData.university} |{" "}
            {resumeData.yop}
          </Typography>
          <Divider className="mt-3">
            <Typography className="mt-2">Professional Experience</Typography>
          </Divider>
          <Typography className="mt-2" variant="h6">
            {resumeData.jobName}
          </Typography>
          <Typography className="mt-2">
            {resumeData.companyName} | {resumeData.companyLocation} |{" "}
            {resumeData.jobDuration}
          </Typography>
          <Divider className="mt-3">
            <Typography className="mt-2">Skills</Typography>
          </Divider>

          {resumeData.skills.length > 0 && (
            <Box className="d-flex gap-3 mt-3">
              {resumeData.skills.map((eachSkill) => (
                <Button variant="outlined">{eachSkill}</Button>
              ))}
            </Box>
          )}
        </Paper>
      </Container>
    </>
  );
};

export default Preview;
