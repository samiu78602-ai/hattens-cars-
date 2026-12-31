import React, { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import type { Dictionary, Language } from '../types/showroom';
import { BUSINESS } from '../utils/catalog';
import { LiquidButton } from './LiquidButton';

interface ShowroomMapProps {
  lang: Language;
  dict: Dictionary;
  variant?: 'dark' | 'light';
}

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName: string;
  formattedAddress: string;
}

const DEFAULT_FALLBACK_ZOOM = 13;
const KUWAIT_VIEW_FALLBACK = { lat: 29.3, lng: 47.92 };

function ShowroomMarkerController({
  lang,
  dict,
}: {
  lang: Language;
  dict: Dictionary;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib || !map) return;

    const queryKey = 'Ardiya Farwaniya Kuwait';
    if (lastFetchedKeyRef.current === queryKey) return;

    let cancelled = false;

    if (!inFlightRef.current || inFlightRef.current.key !== queryKey) {
      const promise = (async () => {
        try {
          const { places } = await placesLib.Place.searchByText({
            textQuery: queryKey,
            fields: ['location', 'displayName', 'formattedAddress'],
            maxResultCount: 1,
          });
          if (cancelled) return;
          const top = places?.[0];
          if (top?.location) {
            const loc = {
              lat: top.location.lat(),
              lng: top.location.lng(),
              displayName: top.displayName || dict.brandName,
              formattedAddress: top.formattedAddress || dict.labels.location,
            };
            lastFetchedKeyRef.current = queryKey;
            setResolved(loc);
            map.setCenter({ lat: loc.lat, lng: loc.lng });
            map.setZoom(14);
          } else {
            lastFetchedKeyRef.current = queryKey;
          }
        } catch (err: unknown) {
          if (cancelled) return;
          lastFetchedKeyRef.current = queryKey;
          const msg = err instanceof Error ? err.message : String(err);
          if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429') || msg.includes('OVER_QUERY_LIMIT')) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setErrorMsg(
            lang === 'ar'
              ? 'تعذر تحميل موقع المعرض تلقائياً. يمكنك فتح الموقع مباشرة عبر خرائط جوجل.'
              : 'Unable to center the map automatically. Use the button below to open in Google Maps.'
          );
        } finally {
          if (inFlightRef.current?.key === queryKey) {
            inFlightRef.current = null;
          }
        }
      })();
      inFlightRef.current = { key: queryKey, promise };
    }

    return () => {
      cancelled = true;
    };
  }, [placesLib, map, lang, dict.brandName, dict.labels.location]);

  if (errorMsg) {
    return (
      <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-[#F3EBDD]/20 bg-[#0B0B0C]/90 px-4 py-3 text-xs text-[#F3EBDD] backdrop-blur-md">
        {errorMsg}
      </div>
    );
  }

  if (!resolved) return null;

  return (
    <>
      <AdvancedMarker
        position={{ lat: resolved.lat, lng: resolved.lng }}
        title={dict.brandName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#C8102E" borderColor="#F3EBDD" glyphColor="#F3EBDD" scale={1.15} />
      </AdvancedMarker>
      {infoOpen && (
        <InfoWindow
          position={{ lat: resolved.lat, lng: resolved.lng }}
          onCloseClick={() => setInfoOpen(false)}
          pixelOffset={[0, -42]}
        >
          <div className="min-w-[180px] p-1 text-[#0B0B0C]">
            <p className="text-sm font-bold">{dict.brandName}</p>
            <p className="mt-0.5 text-xs text-[#0B0B0C]/75">{dict.labels.location}</p>
            <p className="mt-1 text-[11px] text-[#0B0B0C]/55">{resolved.formattedAddress}</p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function ShowroomMap({ lang, dict, variant = 'dark' }: ShowroomMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const isLight = variant === 'light';

  if (!apiKey) {
    return (
      <div
        className={`flex h-[320px] flex-col items-center justify-center gap-4 rounded-[24px] p-6 text-center md:h-[380px] ${
          isLight ? 'liquid-glass-light text-[#0B0B0C]' : 'liquid-glass-dark text-[#F3EBDD]'
        }`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C8102E]/15 text-[#C8102E]">
          <MapPin className="h-6 w-6" />
        </div>
        <div>
          <p className="text-lg font-bold">{dict.brandName}</p>
          <p className={`mt-1 text-sm ${isLight ? 'text-[#0B0B0C]/70' : 'text-[#F3EBDD]/70'}`}>
            {dict.labels.location}
          </p>
        </div>
        <LiquidButton
          as="a"
          href={BUSINESS.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          magnetic={false}
        >
          <ExternalLink className="h-4 w-4" />
          <span>{dict.cta.openMap}</span>
        </LiquidButton>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-[24px] border ${
        isLight ? 'border-[#0B0B0C]/12' : 'border-[#F3EBDD]/16'
      }`}
    >
      <div className="relative h-[340px] w-full md:h-[420px]">
        <APIProvider apiKey={apiKey} region="KW" language={lang}>
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            defaultCenter={KUWAIT_VIEW_FALLBACK}
            defaultZoom={DEFAULT_FALLBACK_ZOOM}
            gestureHandling="cooperative"
            disableDefaultUI={false}
            streetViewControl={false}
            mapTypeControl={false}
            className="h-full w-full"
          >
            <ShowroomMarkerController lang={lang} dict={dict} />
          </GoogleMap>
        </APIProvider>
      </div>
      <div
        className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-sm ${
          isLight ? 'bg-[#E7DEC9] text-[#0B0B0C]' : 'bg-[#141416] text-[#F3EBDD]'
        }`}
      >
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#C8102E]" />
          <span className="font-semibold">{dict.labels.location}</span>
        </div>
        <a
          href={BUSINESS.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8102E] hover:underline"
        >
          <span>{dict.cta.openMap}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
