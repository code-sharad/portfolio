"use client";

import { useEffect, useRef } from "react";

export default function Statement() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;

    let disposed = false;
    let destroy: (() => void) | undefined;
    const modulePath = "/assets/moments/moments.js";
    import(/* webpackIgnore: true */ /* turbopackIgnore: true */ modulePath)
      .then(async ({ mount }) => {
        if (disposed) return;
        const moment = await mount(element);
        if (disposed) moment?.destroy?.();
        else destroy = moment?.destroy;
      })
      .catch(() => {
        // The original statement remains readable if motion cannot load.
      });

    return () => {
      disposed = true;
      destroy?.();
    };
  }, []);

  return (
    <section className="portfolio-section about-section" id="about" data-moment="word-highlight" ref={section}>
      <div className="wrap">
        <h2 className="eyebrow">About me</h2>
        <p className="mo-wh__text">I like building <strong>the whole workflow</strong>, from choosing how the data fits together to getting the app into someone’s hands.</p>
        <p className="about-detail">I studied Electronics &amp; Computer Engineering at Maharashtra Institute of Technology and led web development workshops for more than 100 students through the Google Developer Student Club.</p>
      </div>
    </section>
  );
}
