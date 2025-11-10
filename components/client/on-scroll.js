"use client";

import { useWindowScroll } from "@mantine/hooks";
import { useEffect } from "react";

export default function OnScroll() {
  const [scroll] = useWindowScroll();

  useEffect(() => {
    if (scroll.y > 75) {
      document.body.classList.add("header--sticky");
    } else {
      document.body.classList.remove("header--sticky");
    }
  }, [scroll]);

  return <></>;
}
