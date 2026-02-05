import { Injectable } from "@angular/core"
import { type Observable, of } from "rxjs"
import { Destination } from "../model/destination"


@Injectable({
  providedIn: "root",
})
export class DestinationsService {
  private destinations: Destination[] = [
    {
      id: 1,
      name: "Le Marais",
      distance: "À 0 km",
      image:"./assets/images/hotel.webp",
      slug: "le-marais",
      description:
        "Quartier historique de Paris, connu pour ses hôtels particuliers, ses galeries d'art et sa vie nocturne animée.",
      attractions: ["Place des Vosges", "Musée Picasso", "Centre Pompidou"],
      rating: 4.7,
    },
    {
      id: 2,
      name: "5e arrondissement",
      distance: "À 1 km",
      image:"./assets/images/hotel.webp",
      slug: "5e-arrondissement",
      description: "Quartier latin, centre intellectuel avec la Sorbonne et de nombreux monuments historiques.",
      attractions: ["Panthéon", "Institut du Monde Arabe", "Jardin des Plantes"],
      rating: 4.6,
    },
    {
      id: 3,
      name: "Paris",
      distance: "À 1 km",
      image:"./assets/images/hotel.webp",
      slug: "paris",
      description: "Capitale de la France, connue pour ses monuments emblématiques et sa gastronomie.",
      attractions: ["Tour Eiffel", "Louvre", "Champs-Élysées"],
      rating: 4.8,
    },
    {
      id: 4,
      name: "Centre-ville de Paris",
      distance: "À 1 km",
      image:"./assets/images/hotel.webp",
      slug: "centre-ville-paris",
      description: "Cœur historique de Paris avec ses monuments emblématiques et ses quartiers animés.",
      attractions: ["Notre-Dame", "Sacré-Cœur", "Île de la Cité"],
      rating: 4.9,
    },
  ]

  constructor() {}

  getDestinations(): Observable<Destination[]> {
    return of(this.destinations)
  }

  getDestination(slug: string): Observable<Destination | undefined> {
    const destination = this.destinations.find((d) => d.slug === slug)
    return of(destination)
  }

  getRecommendedDestinations(count = 4): Observable<Destination[]> {
    // Simuler une recommandation (ici on prend simplement les premiers éléments)
    return of(this.destinations.slice(0, count))
  }

  getDestinationsByDistance(maxDistance: number): Observable<Destination[]> {
    // Convertir les distances en nombres pour la comparaison
    const filteredDestinations = this.destinations.filter((d) => {
      const distanceValue = Number.parseInt(d.distance.replace("À ", "").replace(" km", ""))
      return distanceValue <= maxDistance
    })

    return of(filteredDestinations)
  }
}
