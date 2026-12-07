import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { ATELIER_CONFIG, buildWhatsAppUrl } from '../data/atelierConfig';

const AtelierMapInner: React.FC = () => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={ATELIER_CONFIG.mapCenter}
      defaultZoom={ATELIER_CONFIG.mapZoom}
      gestureHandling="cooperative"
      disableDefaultUI={false}
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      className="h-full w-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={ATELIER_CONFIG.mapCenter}
        onClick={() => setInfoOpen((prev) => !prev)}
        title={ATELIER_CONFIG.brandFullName}
      >
        <Pin
          background="#101D35"
          borderColor="#A8754F"
          glyphColor="#E8D7C2"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={250}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#101D35]">
            <p className="font-serif text-base font-semibold">
              {ATELIER_CONFIG.brandFullName}
            </p>
            <p className="mt-1 text-xs text-[#243B60]">{ATELIER_CONFIG.addressLine}</p>
            <p className="mt-1 text-xs font-medium tabular-nums text-[#A8754F]">
              {ATELIER_CONFIG.phoneDisplay}
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const LocationSection: React.FC = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const whatsappHref = buildWhatsAppUrl(
    'Bonjour Rayan Couture VIP Design, je souhaite connaître l’adresse exacte de votre atelier pour prendre rendez-vous.'
  );

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div>
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2
            className="font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold tracking-[0.04em] text-[#101D35]"
            style={{ textWrap: 'balance' }}
          >
            RETROUVEZ-NOUS
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 h-[2px] w-28 origin-left bg-gradient-to-r from-[#A8754F] via-[#D83E5C]/70 to-transparent"
          />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Google Map */}
          <motion.div
            initial={{ opacity: 0, x: -36, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="glass-crystal overflow-hidden rounded-3xl p-2.5 lg:col-span-7"
          >
            <div className="h-[360px] w-full overflow-hidden rounded-2xl bg-[#E8D7C2]/30 sm:h-[420px] lg:h-full lg:min-h-[420px]">
              {apiKey ? (
                <APIProvider
                  apiKey={apiKey}
                  libraries={['marker']}
                  language="fr"
                  region="ML"
                >
                  <AtelierMapInner />
                </APIProvider>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-[#243B60]">
                  <MapPin className="h-8 w-8 text-[#A8754F]" aria-hidden="true" />
                  <p className="font-serif text-xl font-semibold text-[#101D35]">
                    Carte interactive Google Maps
                  </p>
                  <p className="max-w-sm text-sm">
                    La clé Google Maps n’est pas configurée dans cet environnement. Vous pouvez
                    ouvrir l’itinéraire directement ci-contre.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Atelier Contact Card */}
          <motion.div
            initial={{ opacity: 0, x: 36, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="glass-crystal flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div>
              <h3 className="font-serif text-2xl font-semibold tracking-wide text-[#101D35]">
                {ATELIER_CONFIG.brandFullName}
              </h3>

              <div className="mt-7 space-y-6 border-t border-[#A8754F]/20 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A8754F]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium tracking-wider text-[#A8754F]">
                      Adresse de l’atelier
                    </div>
                    <p className="mt-1 text-base font-medium text-[#101D35]">
                      {ATELIER_CONFIG.addressLine}
                    </p>
                    <p className="mt-1 text-sm text-[#243B60]">
                      {ATELIER_CONFIG.addressComplement}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#A8754F]" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-medium tracking-wider text-[#A8754F]">
                      Téléphone
                    </div>
                    <a
                      href={ATELIER_CONFIG.phoneHref}
                      className="mt-1 inline-block text-lg font-semibold tabular-nums text-[#101D35] transition-colors hover:text-[#243B60]"
                    >
                      {ATELIER_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-col gap-3">
              <a
                href={ATELIER_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#101D35] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#243B60] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101D35]"
              >
                <Navigation className="h-4 w-4 text-[#E8D7C2]" aria-hidden="true" />
                Ouvrir l’itinéraire dans Google Maps
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-[#D83E5C]/35 bg-white/80 px-5 py-3 text-sm font-semibold text-[#101D35] transition-colors hover:border-[#D83E5C] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D83E5C]"
              >
                <MessageCircle className="h-4 w-4 text-[#D83E5C]" aria-hidden="true" />
                Contacter sur WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
