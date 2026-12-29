"use client";

import { useEffect, useRef } from "react";
import { attribution, track } from "./track";

export default function TrackView({ event, data }: { event: string; data: Record<string, unknown> }) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    attribution();
    track(event, data);
  }, [event, data]);
  return null;
}
