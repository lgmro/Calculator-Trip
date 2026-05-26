// RouterDB is a global object that contains a dataset of Brazilian routes
// and utility methods for looking up cities and distances.
//
// Structure:
// RouterDB.routes -> Array of route objects
//   { origin: string, destination: string, distanceKM: number }
// RouterDB.getAllCities() -> returns sorted array of unique city names
// RouterDB.findDistance(origin, destination) -> returns distance in km or null

const RouterDB = {
  routes: [
    { origin: 'São Paulo, SP', destination: 'Rio de Janeiro, RJ', distanceKM: 430 },
    { origin: 'São Paulo, SP', destination: 'Brasília, DF', distanceKM: 1015 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Brasília, DF', distanceKM: 1148 },
    { origin: 'São Paulo, SP', destination: 'Campinas, SP', distanceKM: 95 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Niterói, RJ', distanceKM: 13 },
    { origin: 'Belo Horizonte, MG', destination: 'Ouro Preto, MG', distanceKM: 100 },
    { origin: 'Salvador, BA', destination: 'Simões Filho, BA', distanceKM: 30 },
    { origin: 'Fortaleza, CE', destination: 'Natal, RN', distanceKM: 535 },
    { origin: 'Curitiba, PR', destination: 'Florianópolis, SC', distanceKM: 300 },
    { origin: 'Recife, PE', destination: 'João Pessoa, PB', distanceKM: 120 },
    { origin: 'Porto Alegre, RS', destination: 'Caxias do Sul, RS', distanceKM: 130 },
    { origin: 'Manaus, AM', destination: 'Belém, PA', distanceKM: 1660 },
    { origin: 'Goiânia, GO', destination: 'Anápolis, GO', distanceKM: 55 },
    { origin: 'Maceió, AL', destination: 'Aracaju, SE', distanceKM: 280 },
    { origin: 'Campo Grande, MS', destination: 'Dourados, MS', distanceKM: 225 },
    { origin: 'Cuiabá, MT', destination: 'Rondonópolis, MT', distanceKM: 215 },
    { origin: 'Vitória, ES', destination: 'Vila Velha, ES', distanceKM: 15 },
    { origin: 'Aracaju, SE', destination: 'Feira de Santana, BA', distanceKM: 290 },
    { origin: 'Palmas, TO', destination: 'Gurupi, TO', distanceKM: 230 },
    { origin: 'Belo Horizonte, MG', destination: 'Uberlândia, MG', distanceKM: 520 },
    { origin: 'São Paulo, SP', destination: 'Santos, SP', distanceKM: 72 },
    { origin: 'São Paulo, SP', destination: 'Ribeirão Preto, SP', distanceKM: 315 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Petrópolis, RJ', distanceKM: 68 },
    { origin: 'Belo Horizonte, MG', destination: 'Poços de Caldas, MG', distanceKM: 270 },
    { origin: 'Porto Alegre, RS', destination: 'Gramado, RS', distanceKM: 115 },
    { origin: 'Curitiba, PR', destination: 'Joinville, SC', distanceKM: 130 },
    { origin: 'Recife, PE', destination: 'Maceió, AL', distanceKM: 250 },
    { origin: 'Brasília, DF', destination: 'Goiânia, GO', distanceKM: 200 },
    { origin: 'Fortaleza, CE', destination: 'Terra Nova, CE', distanceKM: 340 },
    { origin: 'Salvador, BA', destination: 'Feira de Santana, BA', distanceKM: 110 },
    { origin: 'Manaus, AM', destination: 'Parintins, AM', distanceKM: 363 },
    { origin: 'Belém, PA', destination: 'Santarém, PA', distanceKM: 1000 },
    { origin: 'Vitória, ES', destination: 'Belo Horizonte, MG', distanceKM: 520 },
    { origin: 'Curitiba, PR', destination: 'Foz do Iguaçu, PR', distanceKM: 640 },
    { origin: 'São Paulo, SP', destination: 'Osasco, SP', distanceKM: 25 },
    { origin: 'Rio de Janeiro, RJ', destination: 'Nova Iguaçu, RJ', distanceKM: 40 },
    { origin: 'Belo Horizonte, MG', destination: 'Uberaba, MG', distanceKM: 480 },
    { origin: 'Recife, PE', destination: 'Caruaru, PE', distanceKM: 130 },
    { origin: 'Campinas, SP', destination: 'Sorocaba, SP', distanceKM: 90 },
    { origin: 'São Luís, MA', destination: 'Teresina, PI', distanceKM: 495 },
    { origin: 'Macaé, RJ', destination: 'Campos dos Goytacazes, RJ', distanceKM: 105 },
    { origin: 'Jundiaí, SP', destination: 'Taubaté, SP', distanceKM: 140 },
    { origin: 'Blumenau, SC', destination: 'Joinville, SC', distanceKM: 135 },
    { origin: 'Londrina, PR', destination: 'Maringá, PR', distanceKM: 110 },
    { origin: 'Juiz de Fora, MG', destination: 'Belo Horizonte, MG', distanceKM: 280 },
    { origin: 'Montes Claros, MG', destination: 'Belo Horizonte, MG', distanceKM: 422 },
    { origin: 'Petrolina, PE', destination: 'Juazeiro, BA', distanceKM: 10 },
    { origin: 'Vitória da Conquista, BA', destination: 'Salvador, BA', distanceKM: 520 },
    { origin: 'Ilhéus, BA', destination: 'Porto Seguro, BA', distanceKM: 210 },
    { origin: 'Cabo Frio, RJ', destination: 'Búzios, RJ', distanceKM: 45 },
    { origin: 'Araraquara, SP', destination: 'Ribeirão Preto, SP', distanceKM: 210 },
    { origin: 'Cascavel, PR', destination: 'Chapecó, SC', distanceKM: 300 },
    { origin: 'Santa Cruz do Sul, RS', destination: 'Porto Alegre, RS', distanceKM: 150 },
    { origin: 'Rio Branco, AC', destination: 'Porto Velho, RO', distanceKM: 650 },
    { origin: 'Boa Vista, RR', destination: 'Manaus, AM', distanceKM: 940 },
    { origin: 'Macapá, AP', destination: 'Belém, PA', distanceKM: 520 }
  ],

  getAllCities: function () {
    const citySet = new Set();

    this.routes.forEach((route) => {
      citySet.add(route.origin);
      citySet.add(route.destination);
    });

    return Array.from(citySet).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  },

  findDistance: function (origin, destination) {
    if (typeof origin !== 'string' || typeof destination !== 'string') {
      return null;
    }

    const normalize = (value) => value.trim().toLowerCase();
    const originValue = normalize(origin);
    const destinationValue = normalize(destination);

    for (const route of this.routes) {
      const routeOrigin = normalize(route.origin);
      const routeDestination = normalize(route.destination);

      if (
        (routeOrigin === originValue && routeDestination === destinationValue) ||
        (routeOrigin === destinationValue && routeDestination === originValue)
      ) {
        return route.distanceKM;
      }
    }

    return null;
  }
};
