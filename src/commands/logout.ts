import { confirm } from "@inquirer/prompts";
import { checkPreviousLogin, deleteSession } from "../session";
import { blue, green } from "yoctocolors";

export default async function logout() {
  const previuosLogin = await checkPreviousLogin();
  if (previuosLogin) {
    const confirmation = await confirm({
      message: "Are you sure you want to logout?",
      transformer(value) {
        return value ? "Yes" : "No";
      },
    });
    if (confirmation) {
      await deleteSession();
      console.log(green("Logged out successfully"));
    }
  } else {
    console.log(blue("You are not logged in"));
  }
}
