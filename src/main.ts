// repl.js actually refers to repl.ts
import { startREPL } from "./repl.js";
import { initState } from "./state/state.js";

function main() {
  startREPL(initState());
}

main();