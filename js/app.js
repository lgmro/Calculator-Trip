// app.js initializes the Calculator UI and handles form submission events.
// It uses CONFIG, UI, Calculator, and RouterDB to populate data, validate input,
// calculate emissions, and render the results.

document.addEventListener('DOMContentLoaded', function () {
  // Populate the city autocomplete list and enable distance autofill.
  CONFIG.populateDatalist();
  CONFIG.setupDistanceAutofill();

  const calculatorForm = document.getElementById('calculator-form');
  if (!calculatorForm) {
    console.error('Form com id "calculator-form" não encontrado.');
    return;
  }

  console.log('Calculadora inicializada!');

  calculatorForm.addEventListener('submit', function (event) {
    event.preventDefault();

    // Read and normalize form values.
    const originInput = document.getElementById('origin');
    const destinationInput = document.getElementById('destination');
    const distanceInput = document.getElementById('distance');
    const transportInput = calculatorForm.querySelector('input[name="transport"]:checked');

    const originValue = originInput ? originInput.value.trim() : '';
    const destinationValue = destinationInput ? destinationInput.value.trim() : '';
    const distanceValue = distanceInput ? parseFloat(distanceInput.value) : NaN;
    const selectedTransportMode = transportInput ? transportInput.value : '';

    // Validate required inputs before processing.
    if (!originValue || !destinationValue) {
      alert('Por favor, preencha origem e destino.');
      return;
    }

    if (!selectedTransportMode) {
      alert('Por favor, selecione um modo de transporte.');
      return;
    }

    if (Number.isNaN(distanceValue) || distanceValue <= 0) {
      alert('A distância deve ser um valor maior que zero.');
      return;
    }

    const submitButton = calculatorForm.querySelector('button[type="submit"]');
    if (!submitButton) {
      alert('Não foi possível encontrar o botão de envio.');
      return;
    }

    UI.showLoading(submitButton);

    // Hide previous output sections while processing.
    UI.hideElement('results');
    UI.hideElement('comparison');
    UI.hideElement('carbon-credits');

    setTimeout(function () {
      try {
        // Calculate emissions and savings.
        const emissionValue = Calculator.calculateEmission(distanceValue, selectedTransportMode);
        const carBaselineEmission = Calculator.calculateEmission(distanceValue, 'car');
        const savings = Calculator.calculateSavings(emissionValue, carBaselineEmission);
        const comparisonArray = Calculator.calculateAllModes(distanceValue);
        const carbonCreditAmount = Calculator.calculateCarbonCredits(emissionValue);
        const creditPriceEstimate = Calculator.estimateCreditPrice(carbonCreditAmount);

        // Build result data for rendering.
        const resultData = {
          origin: originValue,
          destination: destinationValue,
          distance: distanceValue,
          emission: emissionValue,
          mode: selectedTransportMode,
          saving: savings
        };

        const carbonCreditsData = {
          credit: carbonCreditAmount,
          price: creditPriceEstimate
        };

        const resultsContainer = document.getElementById('results-content');
        const comparisonContainer = document.getElementById('comparison-content');
        const carbonCreditsContainer = document.getElementById('carbon-credits-content');

        if (resultsContainer) {
          resultsContainer.innerHTML = UI.renderResult(resultData);
        }

        if (comparisonContainer) {
          comparisonContainer.innerHTML = UI.renderComparison(comparisonArray, selectedTransportMode);
        }

        if (carbonCreditsContainer) {
          carbonCreditsContainer.innerHTML = UI.renderCarbonCredit(carbonCreditsData);
        }

        // Reveal sections and scroll to the result area.
        UI.showElement('results');
        UI.showElement('comparison');
        UI.showElement('carbon-credits');
        UI.scrollToElement('results');
      } catch (error) {
        console.error('Erro ao processar cálculo:', error);
        alert('Ocorreu um erro ao calcular as emissões. Por favor, tente novamente.');
      } finally {
        UI.hideLoading(submitButton);
      }
    }, 1500);
  });
});
