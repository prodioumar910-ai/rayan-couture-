import { useEffect } from 'react';
import { ATELIER_CONFIG } from '../data/atelierConfig';

interface SeoMetaProps {
  activeView: 'home' | 'other-models';
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export const SeoMeta: React.FC<SeoMetaProps> = ({ activeView }) => {
  useEffect(() => {
    const origin = window.location.origin;
    const baseUrl = origin + window.location.pathname;
    const pageUrl = activeView === 'other-models' ? `${baseUrl}#autre-model` : baseUrl;

    const title =
      activeView === 'other-models'
        ? `Autres Modèles Sur-Mesure – ${ATELIER_CONFIG.brandFullName}`
        : 'RAYAN COUTURE VIP DESIGN – Couture & Grands Boubous Bamako';

    const description =
      activeView === 'other-models'
        ? 'Découvrez la galerie complète d’autres modèles sur-mesure signés Rayan Couture VIP Design : ensembles modernes, tuniques brodées et grands boubous.'
        : 'Maison de couture sur-mesure à Bamako : grands boubous, tenues homme, cortèges et créations VIP. Commandez votre pièce unique sur WhatsApp.';

    const ogImageUrl = `${origin}/og-image.jpg`;
    const logoUrl = `${origin}/icon-512x512.png`;

    document.title = title;
    setCanonical(baseUrl);

    setMetaTag('meta[name="description"]', 'name', 'description', description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', pageUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    const ldScript = document.getElementById('rayan-jsonld');
    if (ldScript && ldScript.textContent) {
      try {
        const data = JSON.parse(ldScript.textContent) as { '@graph'?: Array<Record<string, unknown>> };
        if (Array.isArray(data['@graph'])) {
          data['@graph'] = data['@graph'].map((node) => {
            if (node['@type'] === 'ClothingStore') {
              return {
                ...node,
                url: baseUrl,
                logo: logoUrl,
                image: ogImageUrl,
              };
            }
            if (node['@type'] === 'WebSite') {
              return {
                ...node,
                url: baseUrl,
              };
            }
            if (node['@type'] === 'BreadcrumbList' && Array.isArray(node.itemListElement)) {
              return {
                ...node,
                itemListElement: node.itemListElement.map((item: Record<string, unknown>) => {
                  const pos = item.position;
                  if (pos === 1) return { ...item, item: baseUrl };
                  if (pos === 2) return { ...item, item: `${baseUrl}#creations` };
                  if (pos === 3) return { ...item, item: `${baseUrl}#autre-model` };
                  return item;
                }),
              };
            }
            return node;
          });
          ldScript.textContent = JSON.stringify(data);
        }
      } catch {
        // Keep static JSON-LD untouched if parsing fails
      }
    }
  }, [activeView]);

  return null;
};
