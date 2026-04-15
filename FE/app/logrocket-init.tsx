"use client";

import { useEffect } from "react";
import LogRocket from "logrocket";

let initialized = false;

export function LogRocketInit() {
  useEffect(() => {
    if (initialized || process.env.NODE_ENV === "test") return;

    LogRocket.init("isjo8c/quirky");
    initialized = true;
  }, []);

  return null;
}
