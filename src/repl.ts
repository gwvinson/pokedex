import { State } from "./state/state.js";

export function cleanInput(input: string): string[] {
    // Trim whitespace from the input, set it to lowercase
    // and finally split it by whitespace. /\s+/ is regex
    // to detect whitespace (single characters or consecutive).
    return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL(state: State) {
    // Create the repl interface.
    const repl = state.interface;

    // Instantiate the repl commands.
    const commands = state.registry;

    // Show the repl prompt.
    repl.prompt();

    // Setup the interface's callback.
    repl.on("line", async (input) => {
        // Clean the input.
        const cleaned = cleanInput(input);

        // If the input is empty, return control to
        // the user and exit.
        if (cleaned.length === 0) {
            repl.prompt();
            return;
        }

        // Check for the presence of a command in the
        // input.
        if (cleaned[0] in commands) {
            // If a command is identified, trigger
            // the command's callback.
            const command = commands[cleaned[0]]
            if (command.name === "explore") {
                await command.callback(state, cleaned[1]);
            } else if (command.name === "catch") {
                await command.callback(state, cleaned[1]);
            } else if (command.name === "inspect") {
                await command.callback(state, cleaned[1]);
            } else {
                await command.callback(state);
            }
        } else {
            // The command is unknown, let the
            // user know.
            console.log("Unknown command");
        }

        // Return control to the user.
        repl.prompt();
    });
}