export interface EventItem {
  id: number;
  title: string;
  category: string;
  date: string;
  place: string;
  price: number;
  imageUrl: string;
  description: string;
}

export const EVENTS: EventItem[] = [
  { id: 1, title: 'Atelier TypeScript', category: 'Atelier', date: '2026-11-15',
    place: 'Campus', price: 0, imageUrl: 'https://picsum.photos/seed/typescript/400/240',
    description: 'Découverte de TypeScript : types, interfaces et bonnes pratiques.' },
  { id: 2, title: 'Atelier Angular Signals', category: 'Atelier', date: '2026-11-22',
    place: 'Salle B12', price: 15, imageUrl: 'https://picsum.photos/seed/signals/400/240',
    description: 'Prise en main des signals : signal(), computed() et update().' },
  { id: 3, title: 'Conférence IA et Web', category: 'Conférence', date: '2026-12-02',
    place: 'Amphi A', price: 0, imageUrl: 'https://picsum.photos/seed/ia/400/240',
    description: "Comment l'intelligence artificielle transforme le développement web." },
  { id: 4, title: 'Conférence Cybersécurité', category: 'Conférence', date: '2026-12-10',
    place: 'Amphi B', price: 20, imageUrl: 'https://picsum.photos/seed/cyber/400/240',
    description: 'Les attaques les plus courantes et comment se protéger.' },
  { id: 5, title: 'Tournoi de Football', category: 'Sport', date: '2026-12-18',
    place: 'Stade universitaire', price: 5, imageUrl: 'https://picsum.photos/seed/football/400/240',
    description: 'Tournoi inter-classes en équipes de 7 joueurs.' },
  { id: 6, title: 'Course solidaire', category: 'Sport', date: '2027-01-09',
    place: 'Parc de la ville', price: 10, imageUrl: 'https://picsum.photos/seed/course/400/240',
    description: 'Une course de 5 km au profit des associations locales.' },
  { id: 7, title: 'Rencontre avec les alumni', category: 'Rencontre', date: '2027-01-20',
    place: 'Hall principal', price: 0, imageUrl: 'https://picsum.photos/seed/alumni/400/240',
    description: "Échanges avec d'anciens étudiants sur leur parcours professionnel." }
];
