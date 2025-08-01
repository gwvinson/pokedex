import { CLICommand } from "../state/state.js";
import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapB } from "./command_map.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "Displays a help message",
        callback: commandHelp,
    },
    map: {
        name: "map",
        description: "Displays 20 locations from the Pokedex",
        callback: commandMap,
    },
    mapb: {
        name: "mapb",
        description: "Displays the 20 previous locations from the Pokedex",
        callback: commandMapB,
    },
    explore: {
        name: "explore",
        description: "Lists the pokemon located in an area",
        callback: commandExplore,
    },
    catch: {
        name: "catch",
        description: "Attempt to catch a pokemon",
        callback: commandCatch,
    },
    inspect: {
        name: "inspect",
        description: "Inspect a Pokemon in your Pokedex",
        callback: commandInspect,
    },
    pokedex: {
        name: "pokedex",
        description: "Print all Pokemon from your Pokedex",
        callback: commandPokedex,
    }
  };
}