import { input, password, select } from "@inquirer/prompts";
import { getApiUrl } from "../utils";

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

  const { access_token, refresh_token } = await response.json();

  console.log(access_token, refresh_token, await response);

  const projects: Array<{
    id: number;
    logical_name: string;
    physical_name: string;
    logo_id: number;
    stripe_customer_id: string;
    active: boolean;
    created_at: string;
    updated_at: string;
  }> = await fetch(getApiUrl("admins/3/projects"), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  }).then((res) => res.json());

  const project = await select({
    choices: projects.map((p) => {
      return {
        name: p.logical_name,
        value: p.physical_name,
        disabled: !p.active,
      };
    }),
    message: "Select a project:",
  });
}
