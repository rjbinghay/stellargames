import axios from "axios";
import appConfig from "../config/appConfig";

const rawgClient = axios.create({
  baseURL: appConfig.rawgApiBaseUrl,
  params: appConfig.rawgApiKey ? { key: appConfig.rawgApiKey } : undefined,
});

export default rawgClient;
