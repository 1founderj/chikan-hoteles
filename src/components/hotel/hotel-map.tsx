import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import { hotelCoordinates } from '@/lib/hotel';

export function HotelMap({ title }: { title: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let map: import('leaflet').Map | undefined;
    let cancelled = false;

    void (async () => {
      const module = await import('leaflet');
      const L = (module as unknown as { default?: typeof module }).default ?? module;
      if (cancelled) return;

      map = L.map(container, {
        center: [hotelCoordinates.lat, hotelCoordinates.lng],
        zoom: 16,
        zoomControl: false,
        scrollWheelZoom: false,
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      L.control.zoom({ position: 'topright' }).addTo(map);

      const icon = L.divIcon({
        className: 'chikan-map-marker',
        html: '<span></span>',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
      L.marker([hotelCoordinates.lat, hotelCoordinates.lng], { icon, title: 'Chikan Hoteles' })
        .addTo(map)
        .bindTooltip('Chikan Hoteles', { direction: 'top', offset: [0, -16] });
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div ref={containerRef} className="hotel-map" role="region" aria-label={title} />;
}
