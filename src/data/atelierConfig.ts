/**
 * Configuration centrale de l'atelier RAYAN COUTURE VIP DESIGN.
 * Modifiez ces valeurs pour mettre à jour l'adresse exacte, les coordonnées GPS et les liens de contact.
 */
export const ATELIER_CONFIG = {
  brandName: 'RAYAN COUTURE',
  brandFullName: 'RAYAN COUTURE VIP DESIGN',
  phoneDisplay: '+223 77 62 38 77',
  phoneHref: 'tel:+22377623877',
  whatsappNumber: '22377623877',
  whatsappBaseUrl: 'https://wa.me/22377623877',
  // Laisser à renseigner jusqu'à confirmation de l'adresse exacte de l'atelier
  addressLine: 'Adresse de l’atelier à renseigner',
  addressComplement: 'Rendez-vous et essayages sur prise de contact',
  // Coordonnées par défaut centrées sur Bamako (à ajuster selon l'emplacement exact)
  mapCenter: {
    lat: 12.6392,
    lng: -8.0029,
  },
  mapZoom: 13,
  // Lien Google Maps pour l'itinéraire (remplacer destination par l'adresse ou les coordonnées exactes)
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=12.6392,-8.0029',
};

export function buildWhatsAppUrl(message: string): string {
  return `${ATELIER_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
