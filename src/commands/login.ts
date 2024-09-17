import { input, password, select } from "@inquirer/prompts";
import { getApiUrl } from "../utils";
import Configstore from "configstore";

export default async function login() {
  const config = new Configstore("chow");

  const email = await input({ message: "Enter your email:", required: true });
  const psw = await password({ message: "Enter your password:", mask: "*" });

  const response = await fetch(getApiUrl("auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password: psw }),
  });

  const { refresh_token } = await response.json();
  config.set("refresh_token", refresh_token);
}
