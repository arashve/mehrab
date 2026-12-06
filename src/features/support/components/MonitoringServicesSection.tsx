import { useState } from 'react';
import { M3ExpressiveCard, M3RevealSection } from '../../../shared/motion/M3Motion';
import {
  EDITORIAL_BODY,
  EDITORIAL_CARD,
  EDITORIAL_DESC,
  EDITORIAL_MEDIA,
  EDITORIAL_META,
  EDITORIAL_TITLE,
  SECTION_HEADING,
  SECTION_LEAD,
} from '../../../shared/styles/tailwind';
import { SUPPORT_MONITORING_CONTENT } from '../support.content';

export function MonitoringServicesSection() {
  const [selectedServiceId, setSelectedServiceId] = useState(
    SUPPORT_MONITORING_CONTENT.services[0].id
  );

  return (
    <M3RevealSection aria-label={SUPPORT_MONITORING_CONTENT.ariaLabel}>
      <div className="mb-5">
        <h2 className={SECTION_HEADING}>{SUPPORT_MONITORING_CONTENT.heading}</h2>
        <p className={SECTION_LEAD}>{SUPPORT_MONITORING_CONTENT.lead}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
        {SUPPORT_MONITORING_CONTENT.services.map((service, idx) => {
          const isSelected = selectedServiceId === service.id;
          const pathD = service.points
            .map((pt, i) => {
              const x = (i / (service.points.length - 1)) * 220;
              const y = 64 - (pt / 100) * 52;
              return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
            })
            .join(' ');

          return (
            <M3ExpressiveCard
              key={service.id}
              onClick={() => setSelectedServiceId(service.id)}
              className={`${EDITORIAL_CARD} text-right ${
                isSelected ? 'ring-2 ring-[var(--md-sys-color-primary)]' : ''
              }`}
            >
              <md-ripple />
              <div
                className={`${EDITORIAL_MEDIA} h-[170px] p-5 flex flex-col justify-between ${
                  idx === 0
                    ? 'bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-on-primary-container)]'
                    : idx === 1
                    ? 'bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]'
                    : 'bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)]'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="tabular-nums text-xs font-bold">{service.activeNodes}</span>
                  <span className="tabular-nums text-sm font-extrabold">{service.uptime}</span>
                </div>

                <svg viewBox="0 0 220 72" className="w-full h-16" aria-hidden="true">
                  <path
                    d={pathD}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className={EDITORIAL_BODY}>
                <span className={`${EDITORIAL_META} tabular-nums text-[var(--md-sys-color-on-surface-variant)]`}>
                  {service.responseMs} · {service.throughput}
                </span>
                <h3 className={EDITORIAL_TITLE}>{service.name}</h3>
                <p className={EDITORIAL_DESC}>{service.subtitle}</p>
              </div>
            </M3ExpressiveCard>
          );
        })}
      </div>
    </M3RevealSection>
  );
}
