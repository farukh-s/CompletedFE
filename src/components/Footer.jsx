import { Box, Typography } from "@mui/material";
import React from "react";
import { CgMail } from "react-icons/cg";
import { IoPhonePortraitOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    // <div>Footer</div>
    <Box className="bg-primary text-white text-center p-5  ">
      <Typography variant="h4" component="div" sx={{ flexGrow: 1 }}>
        Contact Us
      </Typography>
      <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
        <CgMail /> rbuilders@gmail.com
      </Typography>
      <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
        <IoPhonePortraitOutline /> 9898989898
      </Typography>
      <Typography variant="h4" component="div" sx={{ flexGrow: 1 }}>
        Contact with Us
      </Typography>
      <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
        <FaWhatsapp /> <FaInstagram /> <FaLinkedin />
      </Typography>
      <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
        Design & Build with ❤️ using React
      </Typography>
    </Box>
  );
};

export default Footer;
