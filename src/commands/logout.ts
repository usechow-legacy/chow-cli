import { confirm } from "@inquirer/prompts";
import { deleteSession } from "../session";

export default async function logout() {
  const confirmation = await confirm({
    message: "Are you sure you want to logout?",
    transformer(value) {
      return value ? "Yes" : "No";
    },
  });
  if (confirmation) {
    await deleteSession();
    console.log("Logged out successfully");
  }
}
