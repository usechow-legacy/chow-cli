import dotenv from "dotenv";

dotenv.config();

const apiKeyNames = ["CHOW_API_KEY", "CHOW_KEY"];
const apiKeyName: string = apiKeyNames.find((key) => process.env[key]) || "";

if (apiKeyName !== "") {
  const apiKey = process.env[apiKeyName];
  console.log(apiKey);
} else {
  console.error("No API key found");
}
