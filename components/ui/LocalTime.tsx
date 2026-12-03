"use client";
import { useEffect, useState } from "react";

/** Live clock in the client's timezone. Renders a stable placeholder on the server. */
export function LocalTime({ tz }: { tz: string }) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [tz]);
  return <time suppressHydrationWarning>{now ?? "--:--:--"}</time>;
}
