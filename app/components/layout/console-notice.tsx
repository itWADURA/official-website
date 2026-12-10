"use client";

import { useEffect } from "react";

export function ConsoleNotice() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      console.warn("itWADURA: Never paste code into this console unless you understand and trust it. Someone asking you to do so may be trying to access your information.");
    }
  }, []);
  return null;
}
