import { Component, computed, signal } from '@angular/core';
import { EVENTS, EventItem } from '../events.data';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  evenements = signal<EventItem[]>(EVENTS);
  favoris = signal<number[]>([]);
  categorieChoisie = signal('Tous');
  categories = ['Tous', ...new Set(EVENTS.map(e => e.category))];

  nbFavoris = computed(() => this.favoris().length);

  evenementsFiltres = computed(() => {
    const cat = this.categorieChoisie();
    return cat === 'Tous'
      ? this.evenements()
      : this.evenements().filter(e => e.category === cat);
  });

  choisirCategorie(cat: string) {
    this.categorieChoisie.set(cat);
  }

  basculerFavori(id: number) {
    this.favoris.update(liste =>
      liste.includes(id) ? liste.filter(x => x !== id) : [...liste, id]
    );
  }

  estFavori(id: number) {
    return this.favoris().includes(id);
  }
}
