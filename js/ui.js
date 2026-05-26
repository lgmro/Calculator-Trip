// UI is a global object that contains utility functions for formatting values,
// showing and hiding elements, scrolling, and rendering HTML for results.
const UI = {
  // formatNumber returns a number formatted with pt-BR separators and fixed decimals.
  formatNumber: function (number, decimals) {
    const value = Number(number || 0);
    return value.toLocaleString('pt-BR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  },

  // formatCurrency returns a value formatted as Brazilian real.
  formatCurrency: function (value) {
    return Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  },

  // showElement removes the hidden class from an element by ID.
  showElement: function (elementID) {
    const element = document.getElementById(elementID);
    if (!element) return;
    element.classList.remove('hidden');
  },

  // hideElement adds the hidden class to an element by ID.
  hideElement: function (elementID) {
    const element = document.getElementById(elementID);
    if (!element) return;
    element.classList.add('hidden');
  },

  // scrollToElement scrolls the page smoothly to the given element ID.
  scrollToElement: function (elementID) {
    const element = document.getElementById(elementID);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  // renderResult returns HTML for the selected route result card.
  renderResult: function (data) {
    const modeMeta = (CONFIG && CONFIG.TRANSPORT_MODES && CONFIG.TRANSPORT_MODES[data.mode]) || {};
    const emissionText = this.formatNumber(data.emission, 2);
    const distanceText = this.formatNumber(data.distance, 0);
    const savedText = data.saving ? this.formatNumber(data.saving.savedKg, 2) : null;
    const savedPercentage = data.saving ? this.formatNumber(data.saving.percentage, 2) : null;

    return `
      <div class="results__grid">
        <div class="results__card results__card--route">
          <h2 class="results__card-title">Rota</h2>
          <p class="results__card-text">${data.origin} → ${data.destination}</p>
        </div>

        <div class="results__card results__card--distance">
          <h2 class="results__card-title">Distância</h2>
          <p class="results__card-value">${distanceText} km</p>
        </div>

        <div class="results__card results__card--emission">
          <h2 class="results__card-title">Emissão de CO₂</h2>
          <p class="results__card-value">🍃 ${emissionText} kg</p>
        </div>

        <div class="results__card results__card--transport" style="border-color: ${modeMeta.color || '#10b981'};">
          <h2 class="results__card-title">Transporte</h2>
          <p class="results__card-value">${modeMeta.icon || ''} ${modeMeta.label || data.mode}</p>
        </div>
        ${data.mode !== 'car' && data.saving ? `
          <div class="results__card results__card--saving">
            <h2 class="results__card-title">Economia</h2>
            <p class="results__card-value">${savedText} kg</p>
            <p class="results__card-helper">${savedPercentage}% a menos que carro</p>
          </div>
        ` : ''}
      </div>
    `;
  },

  // renderComparison returns HTML comparing emissions for all modes.
  renderComparison: function (modesArray, selectedMode) {
    if (!Array.isArray(modesArray)) {
      return '';
    }

    const maxEmission = modesArray.reduce((max, item) => Math.max(max, item.emission), 0) || 1;

    const getColor = (percentage) => {
      if (percentage <= 25) return '#10b981';
      if (percentage <= 75) return '#f59e0b';
      if (percentage <= 100) return '#f97316';
      return '#ef4444';
    };

    const itemsHtml = modesArray.map((item) => {
      const modeMeta = (CONFIG && CONFIG.TRANSPORT_MODES && CONFIG.TRANSPORT_MODES[item.mode]) || {};
      const emissionText = this.formatNumber(item.emission, 2);
      const percentageText = this.formatNumber(item.percentageVsCar, 2);
      const width = maxEmission > 0 ? Math.min(100, (item.emission / maxEmission) * 100) : 0;
      const barColor = getColor(item.percentageVsCar);
      const selectedClass = item.mode === selectedMode ? 'comparison__item comparison__item--selected' : 'comparison__item';

      return `
        <div class="${selectedClass}">
          <div class="comparison__item-header">
            <span class="comparison__item-icon">${modeMeta.icon || ''}</span>
            <div>
              <strong>${modeMeta.label || item.mode}</strong>
              ${item.mode === selectedMode ? '<span class="comparison__item-badge">Selecionado</span>' : ''}
            </div>
          </div>
          <div class="comparison__item-stats">
            <span>${emissionText} kg CO₂</span>
            <span>${percentageText}% do carro</span>
          </div>
          <div class="comparison__progress-bar" style="background: #e5e7eb;">
            <div class="comparison__progress-fill" style="width: ${width}%; background: ${barColor};"></div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="comparison__list">
        ${itemsHtml}
      </div>
      <div class="comparison__tip-box">
        <p><strong>Dica:</strong> comparar modos de transporte ajuda a entender quais são mais eficientes em termos de CO₂.</p>
      </div>
    `;
  },

  // renderCarbonCredit returns HTML for carbon credit information.
  renderCarbonCredit: function (creditsData) {
    const creditText = this.formatNumber(creditsData.credit, 4);
    const minPrice = this.formatCurrency(creditsData.price.min);
    const maxPrice = this.formatCurrency(creditsData.price.max);
    const averagePrice = this.formatCurrency(creditsData.price.average);

    return `
      <div class="carbon-credits__grid">
        <div class="carbon-credits__card carbon-credits__card--credits">
          <h2 class="carbon-credits__title">Créditos necessários</h2>
          <p class="carbon-credits__value">${creditText}</p>
          <p class="carbon-credits__helper">1 crédito = ${this.formatNumber(CONFIG.CARBON_CREDIT.KG_PER_CREDIT, 0)} kg CO₂</p>
        </div>

        <div class="carbon-credits__card carbon-credits__card--price">
          <h2 class="carbon-credits__title">Preço estimado</h2>
          <p class="carbon-credits__value">${averagePrice}</p>
          <p class="carbon-credits__helper">Faixa: ${minPrice} - ${maxPrice}</p>
        </div>
      </div>

      <div class="carbon-credits__info-box">
        <p>Créditos de carbono representam uma compensação financeira para cada tonelada de CO₂ emitida. Eles ajudam a financiar projetos sustentáveis.</p>
      </div>

      <button class="carbon-credits__button" type="button">Compensar Emissões</button>
    `;
  },

  // showLoading replaces button content with a spinner and disables it.
  showLoading: function (buttonElement) {
    if (!buttonElement) return;
    buttonElement.dataset.originalText = buttonElement.innerHTML;
    buttonElement.disabled = true;
    buttonElement.innerHTML = '<span class="spinner"></span> Calculando...';
  },

  // hideLoading restores button content and enables it.
  hideLoading: function (buttonElement) {
    if (!buttonElement) return;
    buttonElement.disabled = false;
    if (buttonElement.dataset.originalText) {
      buttonElement.innerHTML = buttonElement.dataset.originalText;
    }
  }
};
