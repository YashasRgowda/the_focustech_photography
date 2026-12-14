"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** The current year, read in the browser so a statically built page never shows a stale one. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year ?? ""}</>;
}
