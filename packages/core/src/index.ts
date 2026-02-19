import { greet } from "@miniangular/common";

export function coreGreet(name: string) {
  return greet(name).toUpperCase();
}
