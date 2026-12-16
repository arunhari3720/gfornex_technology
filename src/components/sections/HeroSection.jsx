
import PendulumWipeHero from "../sections/ui/pendulum-wipe-hero";

export default function HeroSection() {
  return (
    <PendulumWipeHero
      height="100svh"
      brand="FORNEX IT SOLUTIONS"
      links={[
        { label: "Home", href: "/" },
        { label: "Our Services", href: "/services" },
        { label: "About Us", href: "#about" },
        { label: "Contact", href: "/contact" },
      ]}
      questions={[
        "BUSINESS NEEDS\nA DIGITAL EDGE?",
        "COMPLEX IDEAS\nNEED A SOLUTION?",
        "READY FOR\nTHE NEXT LEVEL?",
      ]}
      answers={[
        "WE BUILD\nWHAT'S NEXT.",
        "WE TURN IDEAS\nINTO REALITY.",
        "LET'S GROW\nTOGETHER.",
      ]}
      tagline="From custom software and web platforms to cloud technology and digital growth, we build solutions that move businesses forward."
      ctaLabel="Let's Discuss Your Project"
      ctaHref="/contact"
      charm="/fornex-tech-charm.svg"
      autoplay={true}
      className="fornex-hero"
    />
  );
}
