import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SlideStack from "@/components/SlideStack";
import { Blog, Clients, Contact, ExperienceSection, Expertise, Knowledge, Network } from "@/components/Sections";
import { Approach, Hero, Values, Why } from "@/components/Slides";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      image: `${SITE_URL}/opengraph-image.jpg`,
      description: SITE_DESCRIPTION,
      slogan: "Shape. Mobilise. Implement.",
      areaServed: "Worldwide",
      knowsAbout: ["Trade", "Investment", "Economic development", "Market analysis", "Policy and regulatory analysis", "Stakeholder analysis", "Public diplomacy", "Corporate diplomacy"],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME, inLanguage: "en-GB", publisher: { "@id": `${SITE_URL}/#organization` } },
  ],
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <noscript>
        <style>{`.reveal{opacity:1;transform:none}`}</style>
      </noscript>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main">
        {/* First six sections: slide-based parallax stack */}
        <SlideStack>
          <Hero />
          <Why />
          <Values />
          <Approach />
          <Knowledge />
          <Expertise />
        </SlideStack>
        {/* Remaining sections: normal scrolling */}
        <Clients />
        <ExperienceSection />
        <Network />
        <Blog />
        <Contact />
      </main>
      <Reveal />
    </>
  );
}
