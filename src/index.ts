#!/usr/bin/env node
import { Command } from "commander";
import login from "./commands/login";
import logout from "./commands/logout";
import selectModels from "./commands/select-models";
import selectProject from "./commands/select-project";
import generateModels from "./commands/generate-models";
import asciiArt from "./commands/ascii-art";
import { red } from "yoctocolors";

const program = new Command();

program.command("init").action(async () => {
  try {
    await login();
    await selectProject();
    await selectModels();
  } catch (error) {
    if (error instanceof Error) {
      console.log(red(error.message));
    }
  }
});

program.command("login").action(() => {
  try {
    login();
  } catch (error) {
    if (error instanceof Error) {
      console.log(red(error.message));
    }
  }
});

program.command("logout").action(() => {
  try {
    logout();
  } catch (error) {
    if (error instanceof Error) {
      console.log(red(error.message));
    }
  }
});

program.command("project").action(() => {
  try {
    selectProject();
  } catch (error) {
    if (error instanceof Error) {
      console.log(red(error.message));
    }
  }
});

program
  .command("generate")
  .option("-a, --all", "Generate all models")
  .action(async (options) => {
    try {
      await selectModels(options.all);
      await generateModels();
    } catch (error) {
      if (error instanceof Error) {
        console.log(red(error.message));
      }
    }
  });

program.command("ascii").action(() => {
  asciiArt();
});

program.parse();
