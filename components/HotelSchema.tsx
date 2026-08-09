import { hotelInfo } from '@/data/hotelInfo';

export default function HotelSchema() {
  const schemaData = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    'name': hotelInfo.name,
    'description': hotelInfo.subTagline,
    'url': 'https://hotelroyalgangapalace.com',
    'telephone': hotelInfo.contact.phone,
    'email': hotelInfo.contact.email,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': hotelInfo.contact.address,
      'addressLocality': hotelInfo.contact.city,
      'addressRegion': hotelInfo.contact.state,
      'postalCode': hotelInfo.contact.pincode,
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': 29.9774223,
      'longitude': 78.1790026
    },
    'hasMap': hotelInfo.contact.mapDirectUrl,
    'priceRange': '₹₹',
    'image': [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85'
    ],
    'amenityFeature': [
      { '@type': 'LocationFeatureSpecification', 'name': '24/7 Front Desk', 'value': true },
      { '@type': 'LocationFeatureSpecification', 'name': 'Free Wi-Fi', 'value': true },
      { '@type': 'LocationFeatureSpecification', 'name': 'Pure Vegetarian Dining', 'value': true },
      { '@type': 'LocationFeatureSpecification', 'name': 'Family Friendly Rooms', 'value': true },
      { '@type': 'LocationFeatureSpecification', 'name': 'Secure Car Parking', 'value': true },
      { '@type': 'LocationFeatureSpecification', 'name': 'Temple & Travel Assistance', 'value': true }
    ],
    'servesCuisine': 'Pure Vegetarian Indian Cuisine'
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': 'Is Hotel Royal Ganga Palace near Har Ki Pauri in Haridwar?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes, Hotel Royal Ganga Palace is conveniently located with easy access to Har Ki Pauri, sacred Ganga ghats, and major city attractions.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Does the hotel serve pure vegetarian food?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes, Hotel Royal Ganga Palace features an in-house pure vegetarian dining kitchen adhering to the traditions of Haridwar.'
        }
      },
      {
        '@type': 'Question',
        'name': 'Are family rooms and suites available?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Yes, we offer spacious Family Suite Rooms and Royal Ganga Suites designed specifically for families and pilgrimage groups.'
        }
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
