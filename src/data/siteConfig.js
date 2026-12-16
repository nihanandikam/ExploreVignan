/**
 * Site-wide text and the homepage banner.
 * Banner photo: save it as src/assets/images/hero.jpg (or any of jpg, png, webp, avif).
 */
import { findPhoto } from './helpers.js';

const heroPhoto = findPhoto('hero');

export const siteConfig = {
  name: 'Explore Vignan',
  heroImage: heroPhoto || '/images/hero.jpg',
  heroAlt: heroPhoto
    ? 'Vignan University campus'
    : 'Vignan campus (placeholder, replace with a campus photograph)',
  heroTitle: 'Explore Vignan',
  heroSubtitle: 'Discover the Campus. Find Your Destination.',
  intro:
    'Welcome to Explore Vignan, your guide to discovering the campus, its facilities, departments, offices, and important locations. Explore the university and find the information you need with ease.',
  footerTagline: 'Find your way around Vignan’s campus.',
  address:
    'Vignan’s Foundation for Science, Technology & Research (Deemed to be University), Vadlamudi, Guntur 522213',
};