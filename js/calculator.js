// Calculator is a global object that provides emission calculation logic
// using the configuration values defined in CONFIG.
const Calculator = {
  // calculateEmission computes the CO2 emission for a given distance and transport mode.
  // It retrieves the emission factor from CONFIG.EMISSION_FACTORS by transport mode key,
  // multiplies the distance in kilometers by that factor, and returns the value rounded
  // to two decimal places.
  calculateEmission: function (distanceKm, transportMode) {
    const factor = (CONFIG && CONFIG.EMISSION_FACTORS && CONFIG.EMISSION_FACTORS[transportMode]) || 0;
    const emission = Number(distanceKm) * factor;
    return Number(emission.toFixed(2));
  },

  // calculateAllModes returns an array of emissions for all configured transport modes.
  // Each entry includes the mode, emission value, and percentage relative to car emissions.
  calculateAllModes: function (distanceKM) {
    const results = [];
    const baselineMode = 'car';
    const carEmission = this.calculateEmission(distanceKM, baselineMode);

    Object.keys(CONFIG.EMISSION_FACTORS).forEach((mode) => {
      const emission = this.calculateEmission(distanceKM, mode);
      const percentageVsCar = carEmission > 0 ? Number(((emission / carEmission) * 100).toFixed(2)) : 0;

      results.push({
        mode,
        emission,
        percentageVsCar
      });
    });

    results.sort((a, b) => a.emission - b.emission);
    return results;
  },

  // calculateSavings computes the kilograms of CO2 saved when comparing a lower emission
  // mode to a higher baseline emission. It returns both the saved kilograms and the
  // percentage reduction relative to the baseline.
  calculateSavings: function (emission, baselineEmission) {
    const savedKg = Number((baselineEmission - emission).toFixed(2));
    const percentage = baselineEmission > 0 ? Number(((savedKg / baselineEmission) * 100).toFixed(2)) : 0;

    return {
      savedKg,
      percentage
    };
  },

  // calculateCarbonCredits converts an emission quantity in kilograms to carbon credits.
  // It divides the emission by the configured KG_PER_CREDIT value and returns the result
  // rounded to four decimal places.
  calculateCarbonCredits: function (emissionKg) {
    const credits = Number(emissionKg) / Number(CONFIG.CARBON_CREDIT.KG_PER_CREDIT);
    return Number(credits.toFixed(4));
  },

  // estimateCreditPrice returns a price range and average cost for a given number of credits.
  estimateCreditPrice: function (credits) {
    const min = Number((credits * CONFIG.CARBON_CREDIT.PRICE_MIN_BRL).toFixed(2));
    const max = Number((credits * CONFIG.CARBON_CREDIT.PRICE_MAX_BRL).toFixed(2));
    const average = Number(((min + max) / 2).toFixed(2));

    return {
      min,
      max,
      average
    };
  }
};
