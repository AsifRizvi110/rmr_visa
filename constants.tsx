
import { Country, Service } from './types';

export const COUNTRIES: Country[] = [
  {
    id: 'uae',
    name: 'United Arab Emirates',
    image: '/images/united-arab.jpg',
    description: 'The global hub for tourism, business, and luxury living.',
    visaTypes: [
      { title: 'Tourist (30/60 Days)', duration: 'Fast Track' },
      { title: 'Golden Visa', duration: '5-10 Years' },
      { title: 'Job Seeker Visa', duration: '90 Days' },
      { title: 'Transit Visa', duration: '48/96 Hours' }
    ]
  },
  {
    id: 'saudi',
    name: 'Saudi Arabia',
    image: '/images/saudia.jpg',
    description: 'Explore the historical wonders and modern vision of the Kingdom.',
    visaTypes: [
      { title: 'Tourist E-Visa', duration: 'Instant' },
      { title: 'Business Visit', duration: 'Multi-entry' },
      { title: 'Umrah/Hajj Visa', duration: 'Fixed Term' },
      { title: 'Family Visit', duration: '90 Days' }
    ]
  },
  {
    id: 'qatar',
    name: 'Qatar',
    image: '/images/qatar.jpg',
    description: 'Dynamic cultural destination with world-class opportunities.',
    visaTypes: [
      { title: 'Hayya Entry', duration: 'Season Specific' },
      { title: 'Tourist Visa', duration: '30 Days' },
      { title: 'Business Visa', duration: 'Extended' },
      { title: 'Residency Permit', duration: 'Employment' }
    ]
  },
  {
    id: 'kuwait',
    name: 'Kuwait',
    image: '/images/kauwait.jpg',
    description: 'Traditional heritage meets modern commercial enterprise.',
    visaTypes: [
      { title: 'Commercial Visit', duration: '30 Days' },
      { title: 'Family Visit', duration: '90 Days' },
      { title: 'Work Permit', duration: 'Yearly' }
    ]
  },
  {
    id: 'oman',
    name: 'Oman',
    image: '/images/oman.jpg',
    description: 'The pearl of the Arabian peninsula with breathtaking nature.',
    visaTypes: [
      { title: 'Express Visa', duration: '48 Hours' },
      { title: 'E-Tourist Visa', duration: '30 Days' },
      { title: 'Investor Visa', duration: 'Long Term' }
    ]
  },
  {
    id: 'bahrain',
    name: 'Bahrain',
    image: '/images/bahrain.jpg',
    description: 'A friendly island kingdom with rich history and open economy.',
    visaTypes: [
      { title: 'E-Visa', duration: 'Instant' },
      { title: 'Business Visit', duration: 'Multi-entry' },
      { title: 'Work Visa', duration: 'Corporate' }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Visa Consultation',
    description: 'Expert guidance on the best visa routes for your specific needs.',
    icon: 'Search'
  },
  {
    title: 'Document Legalization',
    description: 'Hassle-free attestation and legalization services for all documents.',
    icon: 'FileCheck'
  },
  {
    title: 'Express Processing',
    description: 'Fast-track your application with our direct embassy connections.',
    icon: 'Zap'
  },
  {
    title: 'Travel Insurance',
    description: 'Comprehensive medical and travel coverage required for visa approval.',
    icon: 'Shield'
  }
];
