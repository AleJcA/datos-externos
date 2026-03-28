import { Flags } from "./IFlags";
import { Name } from "./IName";

export interface Country {
  name: Name;
  capital: string[];
  population: number;
  flags: Flags;
}