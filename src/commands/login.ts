import { input, password } from "@inquirer/prompts";
import { getApiUrl } from "../utils";
import { setSession } from "../session";

export default async function login() {
  const email = await input({ message: "Enter your email:", required: true });
  const psw = await password({ message: "Enter your password:", mask: "*" });

  const response = await fetch(getApiUrl("auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password: psw }),
  });

  if (response.ok) {
    const { access_token, refresh_token } = (await response.json()) as {
      access_token: string;
      refresh_token: string;
    };
    setSession(access_token, refresh_token);
  }
}
