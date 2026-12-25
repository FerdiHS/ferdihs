import Image from "next/image";
import type { Contact, HomepageConfig } from "@/lib/profile";

type HeroProps = {
  contact: Contact;
  homepage?: HomepageConfig;
};

export function Hero({ contact, homepage }: HeroProps) {
  const [first, ...rest] = contact.name.split(" ");

  return (
    <section className="hero" aria-labelledby="name">
      <div>
        <h1 id="name">
          {first} {rest.length > 0 && <br />}
          {rest.join(" ")}<span aria-hidden="true">.</span>
        </h1>
        {homepage?.headline && <p className="headline">{homepage.headline}</p>}
        {homepage?.summary && <p className="summary">{homepage.summary}</p>}
        <div className="actions">
          <a href="#projects" className="primary">
            View projects <span aria-hidden="true">↓</span>
          </a>
          <a href={contact.github.url} target="_blank" rel="noopener noreferrer">
            <Image src="/github.svg" width={20} height={20} alt="" />
            GitHub
          </a>
          <a href={contact.linkedin.url} target="_blank" rel="noopener noreferrer">
            <Image src="/linkedin.svg" width={26} height={26} alt="" />
            LinkedIn
          </a>
        </div>
      </div>
      <figure>
        <Image src="/trefoil.svg" width={544} height={510} alt="" priority />
        <figcaption>Fig. 01 — Trefoil knot</figcaption>
      </figure>
    </section>
  );
}
