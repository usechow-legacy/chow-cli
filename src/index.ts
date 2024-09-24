#!/usr/bin/env node
import { Command } from "commander";
import login from "./commands/login";
import logout from "./commands/logout";
import selectModels from "./commands/select-models";
import selectProject from "./commands/select-project";
import generateModels from "./commands/generate-models";
import setDir from "./commands/set-dir";
import { red } from "yoctocolors";
import { setConfig } from "./configuration";

const program = new Command();

program.command("init").action(async () => {
  try {
    await login();
    await selectProject();
    await selectModels();
    await generateModels();
  } catch (error) {
    if (error instanceof Error) {
      console.log(red(error.message));
    }
  }
});

program
  .command("login")
  .description("Log in to have access to your projects")
  .action(async () => {
    try {
      await login();
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program
  .command("logout")
  .description("Log out the current user")
  .action(async () => {
    try {
      await logout();
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program
  .command("project")
  .description("Change the selected project")
  .action(async () => {
    try {
      await selectProject();
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program
  .command("dir")
  .argument("<dir>", "Directory where the models will be generated")
  .description("Change the directory where the models will be generated")
  .action(async (dir) => {
    try {
      setDir(dir);
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program
  .command("reset-dir")
  .description("Reset the directory where the models will be generated")
  .action(async () => {
    try {
      setDir();
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program
  .command("generate")
  .description("Generate models from selected project")
  .option("-a, --all", "Generate all models")
  .action(async (all) => {
    try {
      await selectModels(all);
      await generateModels();
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program.parse();
