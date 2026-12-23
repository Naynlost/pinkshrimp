import Section from "../components/ui/Section";
import SectionHeader from "../components/ui/SectionHeader";
import { WINTER_ARTS } from "../data/content";
import "./ArtGallery.css";

export default function ArtGallery() {
  return (
    <Section id="art" borderTop borderBottom>
      <SectionHeader
        tone="winter"
        eyebrow="сами создаем оформление"
        title="Зима на Pink Shrimp"
        lead="Каждые две недели сервер менял оформление: фон приглашения и баннера рисуют наши художницы."
      />
      <div className="gallery">
        {WINTER_ARTS.map(({ image, alt }) => (
          <a key={image} className="gallery__item" href={image} target="_blank" rel="noopener noreferrer">
            <img src={image} alt={alt} width="1716" height="1072" loading="lazy" decoding="async" />
          </a>
        ))}
      </div>
    </Section>
  );
}
