"use client";

import { useEffect } from "react";
import { trackModuleView } from "@/lib/actions/progress";

export function TrackView({ moduleId }: { moduleId: string }) {
  useEffect(() => {
    void trackModuleView(moduleId);
  }, [moduleId]);

  return null;
}