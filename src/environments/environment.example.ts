// Plantilla de configuración. Cópiala como environment.ts y environment.prod.ts
// y pon tu API key de OpenWeather. Esos dos archivos no se suben a Git.

export const environment = {
  production: false, // true en environment.prod.ts
  openWeather: {
    apiKey: 'TU_API_KEY',
    baseUrl: 'https://api.openweathermap.org',
  },
};
