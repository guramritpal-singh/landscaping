// Edit business details here. Address, phone and email are PLACEHOLDERS.
export const business = {
  name: 'Fernstone Gardens',
  street: '12 Example Lane',
  city: 'Springfield, ST 00000',
  phone: '(555) 014-2386',
  tel: '+15550142386',
  email: 'hello@fernstone.example',
  hours: 'Monday to Friday, 7:30 to 17:00',
}

export const services = [
  { title: 'Lawn care & mowing', text: 'Regular cutting, edging, feeding and weed control.', image: 'lawn' },
  { title: 'Landscape design', text: 'Scaled plans and layouts shaped around your site.', image: 'design' },
  { title: 'Garden planning', text: 'Planting schemes and a season-by-season schedule.', image: 'planning' },
  { title: 'Hedges & plants', text: 'Trimming, shaping, watering and replanting.', image: 'hedges' },
  { title: 'Tree planting', text: 'Selection, planting and aftercare for young trees.', image: 'tree' },
  { title: 'General maintenance', text: 'Sweeping, leaf clearing and seasonal tidy-ups.', image: 'maintenance' },
]

export const projects = [
  { title: 'Courtyard retreat', type: 'design', text: 'Shade planting and a small water bowl for a walled yard.', colors: ['#4f7a62', '#e8a15f'] },
  { title: 'Stepped terrace', type: 'build', text: 'Dry-stone walls turning a steep slope into usable levels.', colors: ['#c7814a', '#f3d9b1'] },
  { title: 'Pollinator front garden', type: 'design', text: 'A paved frontage replaced with long-season flowers.', colors: ['#8aa68a', '#f7efe0'] },
  { title: 'Family lawn and deck', type: 'build', text: 'A level play lawn beside a timber dining deck.', colors: ['#23503f', '#c7814a'] },
  { title: 'Orchard upkeep', type: 'care', text: 'A yearly pruning and mowing plan for fruit trees.', colors: ['#2f6049', '#e8a15f'] },
  { title: 'Rain garden', type: 'care', text: 'Planting and maintenance for a roof-water basin.', colors: ['#3d6b73', '#8aa68a'] },
]

// Sample quotes for layout only. Replace with real client feedback.
export const testimonials = [
  { quote: 'The plan made sense of an awkward slope, and we knew the price before any digging started.', who: 'Homeowner', job: 'Terrace build' },
  { quote: 'They chose plants that cope with our shade, so the beds still look full in late summer.', who: 'Homeowner', job: 'Garden design' },
  { quote: 'Visits happen when they say they will, and the lawn has never looked tidier.', who: 'Property manager', job: 'Garden care' },
]

export const policies = [
  { path: '/privacy', title: 'Privacy Policy', covers: 'what personal information the site collects, why, and how to have it removed' },
  { path: '/refunds', title: 'Refund Policy', covers: 'deposits, cancellations and when money is returned' },
  { path: '/terms', title: 'Terms & Conditions', covers: 'quotes, scheduling, payment and warranties' },
  { path: '/accessibility', title: 'Accessibility Statement', covers: 'the accessibility standard you aim for, known gaps and how to report a problem' },
]

export const links = [
  { path: '/', title: 'Home' },
  { path: '/services', title: 'Services' },
  { path: '/projects', title: 'Projects' },
  { path: '/about', title: 'About' },
  { path: '/contact', title: 'Contact' },
]
