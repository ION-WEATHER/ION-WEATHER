/** Lugar del que se pide el tiempo, venga del buscador o de la ubicación actual. */
export interface Ciudad {
  nombre: string;
  /** Región o comunidad. La Geocoding API no siempre la devuelve. */
  region?: string;
  /** Código de país de dos letras, por ejemplo ES. */
  pais: string;
  lat: number;
  lon: number;
}
