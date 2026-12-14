import { useCopy } from "@/i18n/use-copy";
import { ArrowDown, Check, CornerDownRight } from "lucide-react";
import { SNABBPROV } from "@/content/portfolio";
import "./snabbprov-technical-cards.css";

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.55,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function LayerStack() {
  return (
    <svg
      className="sp-tech-card__icon sp-tech-card__icon--red"
      viewBox="0 0 40 40"
      aria-hidden="true"
    >
      <path {...line} d="M2.5 12 20 3l17.5 9L20 21ZM2.5 20 20 29l17.5-9M2.5 28 20 37l17.5-9" />
    </svg>
  );
}

function Cylinder() {
  return (
    <svg className="sp-tech-card__icon" viewBox="0 0 36 40" aria-hidden="true">
      <path {...line} d="M3 9c0-7 30-7 30 0S3 16 3 9ZM3 9v22c0 7 30 7 30 0V9M3 23c0 7 30 7 30 0" />
      <path {...line} className="sp-tech-card__detail" d="M3 16c0 7 30 7 30 0" />
    </svg>
  );
}

function DeploymentCube() {
  return (
    <svg
      className="sp-tech-card__icon sp-tech-card__icon--red"
      viewBox="0 0 34 36"
      aria-hidden="true"
    >
      <path {...line} d="M17 3 31 10.5v15L17 33 3 25.5v-15ZM3 10.5l14 7.5 14-7.5M17 18v15" />
    </svg>
  );
}

function Envelope() {
  return (
    <svg className="sp-tech-card__icon" viewBox="0 0 38 32" aria-hidden="true">
      <rect {...line} x="2" y="4" width="34" height="24" rx="2" />
      <path {...line} className="sp-tech-card__detail" d="m3 6 16 13L35 6M29 23l4 3" />
    </svg>
  );
}

function ProviderMap() {
  return (
    <svg className="sp-tech-provider__map" viewBox="0 0 196 151" aria-hidden="true">
      <path d="M7 129 98 85l91 44-91 22Z" fill="#eddad4" opacity=".54" />
      <path d="m7 93 91-45 91 45-91 45Z" fill="#f9b5ad" fillOpacity=".6" />
      <path d="m7 93 91 45 91-45M7 93l91-45 91 45" fill="none" stroke="#614c4b" strokeWidth="1.1" />
      <path d="m7 75 91-45 91 45-91 45Z" fill="#f3a6a2" opacity=".32" />
      <path d="m98 6 91 45-91 45L7 51Z" fill="#fffaf7" fillOpacity=".88" />
      <path
        d="m25.2 60 91-45m-72.8 54 91-45m-72.8 54 91-45m-72.8 54 91-45M25.2 42l91 45m-72.8-54 91 45m-72.8-54 91 45m-72.8-54 91 45"
        fill="none"
        stroke="#eaa49b"
        strokeWidth=".7"
        opacity=".7"
      />
      <path d="m98 6 91 45-91 45L7 51Z" fill="none" stroke="#4e4344" strokeWidth="1.1" />
      <path d="m62 51 36-18 36 18-36 18Z" fill="#f2a09e" opacity=".18" />
      <path
        d="M104 51c-5-7-17-21-17-31a17 17 0 1 1 34 0c0 10-12 24-17 31Z"
        fill="var(--sp-work-red, #e21721)"
      />
      <circle cx="104" cy="20" r="7" fill="#fffaf7" />
    </svg>
  );
}

function BankIdPhone() {
  return (
    <svg className="sp-tech-bankid__phone" viewBox="0 0 74 90" aria-hidden="true">
      <g transform="translate(22 4) skewX(-10)">
        <rect x="2" y="1" width="49" height="82" rx="7" fill="#c5b6b2" />
        <rect {...line} width="48" height="82" rx="6" />
        <path d="M4 7c0-2 1-3 3-3h34c2 0 3 1 3 3v67c0 2-1 4-4 4H8c-3 0-4-2-4-4Z" fill="#fffaf7" />
        <path {...line} strokeWidth=".85" d="M17 3h14M20 78h8" />
        <g {...line}>
          <rect x="12" y="22" width="9" height="9" rx="1.4" />
          <rect x="26" y="22" width="9" height="9" rx="1.4" />
          <rect x="12" y="35" width="9" height="9" rx="1.4" />
          <path d="M26 35h3m6 0v9h-9v-4h4" />
        </g>
      </g>
    </svg>
  );
}

export function SnabbprovDataCards() {
  const t = useCopy();
  const { provider, redis, postgres } = SNABBPROV.exhibit;
  return (
    <div className="sp-work-data-cards">
      <article className="sp-tech-card sp-tech-card--bracket sp-tech-provider">
        <header className="sp-tech-card__heading">
          <LayerStack />
          <div>
            <h2>{t(provider.name)}</h2>
            <p className="sp-tech-card__meta">
              {t(t("Provider API") + " ")}
              <span aria-hidden="true">·</span> <strong>{t(provider.method)}</strong>{" "}
              <code>{t(provider.endpoint)}</code>
            </p>
          </div>
        </header>
        <div className="sp-tech-provider__body">
          <div className="sp-tech-provider__recovery">
            <div className="sp-tech-provider__rate">
              <strong>{t(provider.rateLimit.code)}</strong>
              <span>{t(provider.rateLimit.label)}</span>
            </div>
            <ul role="list" className="sp-tech-provider__actions">
              {provider.rateLimit.recovery.map((action) => (
                <li key={action}>
                  <CornerDownRight size={14} aria-hidden="true" />
                  {t(action)}
                </li>
              ))}
            </ul>
          </div>
          <ProviderMap />
        </div>
      </article>
      <div className="sp-tech-datastores">
        <article className="sp-tech-card sp-tech-datastore">
          <div className="sp-tech-card__heading">
            <LayerStack />
            <div>
              <h2>{t(redis.name)}</h2>
              <p className="sp-tech-card__meta">{t(redis.summary)}</p>
            </div>
          </div>
        </article>
        <article className="sp-tech-card sp-tech-datastore">
          <div className="sp-tech-card__heading">
            <Cylinder />
            <div>
              <h2>{t(postgres.name)}</h2>
              <p className="sp-tech-card__meta">{t(postgres.summary)}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export function SnabbprovIntegrationCards() {
  const t = useCopy();
  const { bankId, http, docker, email } = SNABBPROV.exhibit;
  return (
    <div className="sp-work-integration-cards">
      <article className="sp-tech-card sp-tech-card--bracket sp-tech-bankid">
        <h2>
          {t(bankId.name)}
          <svg viewBox="0 0 35 41" aria-hidden="true">
            <path d="M7 13 6 3m9 11 6-6m-2 16 12-3m-13 12 7 5" />
          </svg>
        </h2>
        <div className="sp-tech-bankid__body">
          <BankIdPhone />
          <ul role="list" className="sp-tech-bankid__steps">
            {bankId.steps.map((step) => (
              <li key={step}>
                <Check className="sp-tech-bankid__check" size={15} aria-hidden="true" />
                {t(step)}
              </li>
            ))}
          </ul>
        </div>
        <p className="sp-tech-bankid__session sp-tech-card__meta">{t(bankId.session)}</p>
      </article>
      <article className="sp-tech-card sp-tech-card--bracket sp-tech-http">
        <div className="sp-tech-http__heading">
          <h2>{t(http.name)}</h2>
          <code>{t(http.path)}</code>
        </div>
        <p className="sp-tech-http__methods sp-tech-card__meta">{t(http.methods.join(" · "))}</p>
        <ol role="list" className="sp-tech-http__flow">
          {http.validation.map((step, i) => (
            <li key={step}>
              {i !== 0 && <ArrowDown size={14} aria-hidden="true" />}
              <span>{t(step)}</span>
            </li>
          ))}
        </ol>
      </article>
      <article className="sp-tech-card sp-tech-card--bracket sp-tech-deployment">
        <div className="sp-tech-card__heading">
          <DeploymentCube />
          <h2>{t(docker.name)}</h2>
        </div>
        <ul
          className="sp-tech-deployment__services"
          role="list"
          aria-label={t("Conceptual service groups")}
        >
          {docker.services.map((service) => (
            <li key={service}>{t(service)}</li>
          ))}
        </ul>
      </article>
      <article className="sp-tech-card sp-tech-card--bracket sp-tech-email">
        <div className="sp-tech-card__heading">
          <Envelope />
          <div>
            <h2>{t(email.name)}</h2>
            <p className="sp-tech-card__meta">{t(email.description)}</p>
          </div>
        </div>
      </article>
    </div>
  );
}
