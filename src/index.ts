#!/usr/bin/env node
import { Command } from "commander";
import login from "./commands/login";
import selectModels from "./commands/select-models";

const program = new Command();

program.command("init").action(() => {
  console.log("init");
});

program.command("login").action(() => {
  login();
});

program.command("generate").action(() => {
  selectModels();
});

program.parse();
