import { bgBlue, white } from "yoctocolors";
import figlet from "figlet";

export default function asciiArt() {
  const whitespace = " ".repeat((process.stdout.columns - 49) / 6);
  const asciiArt = figlet.text(
    "\n\n" + whitespace + "Chow" + whitespace,
    {
      font: "DOS Rebel",
      horizontalLayout: "fitted",
      width: process.stdout.columns,
    },
    (err, data) => {
      if (data) console.log(bgBlue(data));
    }
  );
  // console.log(bgBlue(white(asciiArt)));
}
