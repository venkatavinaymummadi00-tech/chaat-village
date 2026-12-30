import React from 'react';
import business from '../../data/business.json';

/**
 * Restaurant JSON-LD structured data for local SEO.
 * Strictly uses verified/supplied business details — no fake ratings,
 * review counts, or invented geo coordinates.
 */
export default function StructuredData() {
  const verifiedSocials = Object.values(business.platforms)
    .filter((platform) => platform.url)
    .map((platform) => platform.url);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: business.displayName,
    description: business.seo.homeDescription,
    telephone: business.contact.phoneDisplay,
    priceRange: business.approxCostPerPerson,
    servesCuisine: ['Indian Street Food', 'Chaats', 'Fast Food'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${business.address.line1}, ${business.address.landmark}`,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.postalCode,
      addressCountry: 'IN',
    },
    ...(business.maps.latitude && business.maps.longitude
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: business.maps.latitude,
            longitude: business.maps.longitude,
          },
          hasMap: business.maps.directionsUrl,
        }
      : {}),
    openingHoursSpecification: business.openingHours.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.schemaDays,
      opens: slot.opens,
      closes: slot.closes,
    })),
    hasMenu: `${business.seo.siteUrl}/menu`,
    ...(verifiedSocials.length > 0 ? { sameAs: verifiedSocials } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
