#!/usr/bin/env node
import { Command } from "commander";
import login from "./commands/login";
import selectModels from "./commands/select-models";
import selectProject from "./commands/select-project";

const program = new Command();

program.command("init").action(async () => {
  try {
    await login();
    await selectProject();
    await selectModels();
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
  }
});

program.command("login").action(() => {
  try {
    login();
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
  }
});

program.command("project").action(() => {
  try {
    selectProject();
  } catch (error) {
    if (error instanceof Error) {
      console.error(error.message);
    }
  }
});

program
  .command("generate")
  .option("-a, --all", "Generate all models")
  .action((options) => {
    try {
      selectModels(options.all);
    } catch (error) {
      if (error instanceof Error) {
        console.error(error.message);
      }
    }
  });

program.parse();
