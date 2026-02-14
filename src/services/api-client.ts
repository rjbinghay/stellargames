import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "41378b0cd01a4aa580db93a994b5d021",
  },
});
