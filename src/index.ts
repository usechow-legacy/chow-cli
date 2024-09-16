#!/usr/bin/env node
import dotenv from "dotenv";
import { Command } from "commander";

dotenv.config();

const program = new Command();

program.command("init").action(() => {
  console.log("init");
});

program.command("login").action(() => {
  console.log("login");
});

program.command("generate").action(() => {
  console.log("generate");
});

program.parse();
