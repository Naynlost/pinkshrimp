import AppLink from "../ui/AppLink";
import Button from "../ui/Button";
import SocialIcon from "../icons/SocialIcons";
import { LINKS, EMAIL_ADDRESS } from "../../data/links";
import "./Footer.css";

const SOCIALS = [
  { label: "Telegram", href: LINKS.telegram, icon: "telegram" },
  { label: "TikTok", href: LINKS.tiktok, icon: "tiktok" },
  { label: "Twitch", href: LINKS.twitch, icon: "twitch" },
  { label: "Boosty", href: LINKS.boosty, icon: "boosty" },
];

export default function Footer() {
  return (
    <footer className="footer section section--plum">
      <div className="container">
        <div className="footer__cta">
          <img src="/img/logo.png" alt="" width="140" height="140" />
          <div>
            <h2>Готова присоединиться?</h2>
            <p>
              Верификация займёт 30 секунд — дальше выбирай роли и знакомься.
              <br />
              Мы - дружелюбный женский дискорд сервер pink shrimp.
            </p>
          </div>
          <Button>Вступить в Discord</Button>
        </div>

        <div className="footer__columns">
          <div>
            <b className="footer__brand">Pink Shrimp</b>
            <p>Женский Discord-сервер для общения и игр.</p>
            <p className="footer__contact">Связь:<br /><AppLink href={LINKS.email}>{EMAIL_ADDRESS}</AppLink></p>
          </div>
          <div>
            <h5>Сервер</h5>
            <AppLink href={LINKS.discord}>Ссылка на Discord</AppLink>
            <AppLink href={LINKS.discordCatalog}>Страница в Discord-каталоге</AppLink>
          </div>
          <div>
            <h5>Мы в соцсетях</h5>
            {SOCIALS.map(({ label, href, icon }) => (
              <AppLink key={label} href={href} className="footer__social">
                <span>{label}</span>
                <SocialIcon name={icon} />
              </AppLink>
            ))}
          </div>
        </div>

        <p className="footer__copy">© 2026 Pink Shrimp</p>
      </div>
    </footer>
  );
}
