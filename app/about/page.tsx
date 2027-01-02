import type { Metadata } from "next";
import { statement } from "@/data/site";
import Label from "../_components/Label";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main className="about-page flex-1">
      <section className="grid gap-6 wrap pb-14 pt-10 md:grid-cols-12 md:gap-5 md:pb-20 md:pt-14">
        <Label className="rise md:col-span-2">About</Label>
        <div className="md:col-span-10">
          <h1 className="rise max-w-4xl text-[26px] font-semibold leading-[1.4] tracking-[-0.02em] [animation-delay:80ms] md:text-[40px]">
            {statement.headline}
          </h1>
          <div className="rise mt-8 max-w-2xl space-y-4 text-[16px] leading-[1.85] text-ink/80 [animation-delay:160ms] md:mt-10">
            {statement.en.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <style>{`body:has(.about-page) > footer { display: none; }`}</style>
    </main>
  );
}
