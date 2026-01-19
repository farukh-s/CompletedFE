import axios from "axios";

const axiosConfig = async (method, url, reqBody) => {
  let confiOBj = {
    method: method,
    url: url,
    data: reqBody,
  };

  return await axios(confiOBj)
    .then((res) => {
      return res;
    })
    .catch((err) => {
      return err;
    });
};

export default axiosConfig;
