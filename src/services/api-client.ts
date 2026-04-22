import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "72df34d8983e482b8526c8e6c83dc12d",
  },
});
