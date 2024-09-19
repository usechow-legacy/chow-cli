import { getApiUrl } from "../utils";
import { select } from "@inquirer/prompts";
import { getSession, getUser } from "../session";
import Configstore from "configstore";
import Project from "../types/project";

export default async function selectProject() {
  const { accessToken } = await getSession();
  const { id } = getUser();
  const config = new Configstore("chow");

  const response = await fetch(getApiUrl(`admins/${id}/projects`), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (response.ok) {
    const projects = (await response.json()) as Array<Project>;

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

    config.set("project", project);
  } else {
    throw new Error("Failed to fetch projects");
  }
}
