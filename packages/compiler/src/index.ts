import { coreGreet } from "@miniangular/core";

export function compileGreet(name: string) {
  return `compiled:${coreGreet(name)}`;
}
