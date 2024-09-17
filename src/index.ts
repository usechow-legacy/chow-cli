#!/usr/bin/env node
import { Command } from "commander";
import login from "./commands/login";

const program = new Command();

program.command("init").action(() => {
  console.log("init");
});

program.command("login").action(() => {
  login();
});

program.command("generate").action(() => {
  console.log("generate");
});

program.parse();
