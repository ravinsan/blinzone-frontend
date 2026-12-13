"use client";

import { useEffect, useState } from "react";

export default function RotatingServiceNames({
  services,
}: {
  services: string[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (services.length < 2) {
      return;
    }

    let transitionTimeout: ReturnType<typeof setTimeout>;
    const rotationInterval = setInterval(() => {
      setIsVisible(false);
      transitionTimeout = setTimeout(() => {
        setActiveIndex((index) => (index + 1) % services.length);
        setIsVisible(true);
      }, 250);
    }, 3000);

    return () => {
      clearInterval(rotationInterval);
      clearTimeout(transitionTimeout);
    };
  }, [services.length]);

  if (services.length === 0) {
    return null;
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="relative mx-auto block h-9 w-full overflow-hidden text-center sm:h-12 lg:h-14"
      >
        <span
          className={`absolute inset-0 flex items-center justify-center whitespace-nowrap text-2xl font-black leading-none text-[lab(61_59.09_70.31)] transition-all duration-300 ease-in-out motion-reduce:transition-none sm:text-4xl lg:text-5xl ${
            isVisible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          {services[activeIndex]}
        </span>
      </div>
      <p className="sr-only">Available services include {services.join(", ")}.</p>
    </>
  );
}
