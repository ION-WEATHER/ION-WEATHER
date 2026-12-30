import type { Ciudad } from './ciudad.model';

/** Estados del cielo que sabe pintar la app. Cada uno tiene su icono en el diseño. */
export type EstadoCielo =
  'soleado' | 'despejado-noche' | 'intervalos' | 'nublado' | 'lluvia' | 'tormenta' | 'nieve' | 'niebla';

export interface Viento {
  /** En km/h. OpenWeather lo da en m/s, así que el servicio lo multiplica por 3,6. */
  velocidad: number;
  /** Dirección de la que viene, en grados: 0 es norte y 90 es este. */
  direccion: number;
  /** Racha máxima en km/h, si la API la da. */
  racha?: number;
}

/** Datos comunes a cualquier momento. Temperaturas en grados Celsius. */
interface TiempoBase {
  fecha: Date;
  temperatura: number;
  cielo: EstadoCielo;
  /** Texto de la API, ya en el idioma pedido. */
  descripcion: string;
  viento: Viento;
}

export interface TiempoActual extends TiempoBase {
  sensacion: number;
  /** Porcentaje de 0 a 100. */
  humedad: number;
  puntoRocio: number;
  uv: number;
  /** Lluvia o nieve de la última hora, en mm. */
  precipitacion: number;
}

/** Un tramo de la previsión: de 1 hora para hoy y de 3 horas para los demás días. */
export interface Hora extends TiempoBase {
  /** Porcentaje de 0 a 100. */
  probabilidadLluvia: number;
  /** Lluvia o nieve del tramo, en mm. */
  precipitacion: number;
  /** Solo en los tramos de 1 hora: la API de 3 horas no lo incluye. */
  uv?: number;
}

export interface Dia {
  fecha: Date;
  maxima: number;
  minima: number;
  cielo: EstadoCielo;
  descripcion: string;
  probabilidadLluvia: number;
  precipitacion: number;
  viento: Viento;
  uvMaximo: number;
  /** Cada hora si es hoy; cada 3 horas en los demás días. */
  horas: Hora[];
}

/** Todo lo que necesitan las páginas de tiempo para una ciudad. */
export interface Prevision {
  ciudad: Ciudad;
  actual: TiempoActual;
  /** Cinco días, empezando por hoy. */
  dias: Dia[];
}
