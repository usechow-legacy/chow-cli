import Configstore from "configstore";
import { getApiUrl } from "../utils";
import { select } from "@inquirer/prompts";
import { jwtDecode } from "jwt-decode";

type JWTPayload = {
  id: number;
  email: string;
  clientId: string;
  iat: number;
  exp: number;
};

export default async function selectProject() {
  const config = new Configstore("chow");
  const accessToken = config.get("access_token");
  const { id } = jwtDecode<JWTPayload>(accessToken);

  const response = await fetch(getApiUrl(`admins/${id}/projects`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  if (!response.ok) {
  }
  const projects: Array<{
    id: number;
    logical_name: string;
    physical_name: string;
    logo_id: number;
    stripe_customer_id: string;
    active: boolean;
    created_at: string;
    updated_at: string;
  }> = await response.json();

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
