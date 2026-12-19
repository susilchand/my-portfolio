"use client";

import { useEffect, useState } from "react";

export default function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatTime = () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Yangon",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

    setTime(formatTime());
    const interval = window.setInterval(() => setTime(formatTime()), 30000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <p className="local-time">
      <i aria-hidden="true" />
      {time || "--:--"}
      <span>MMT</span>
    </p>
  );
}
