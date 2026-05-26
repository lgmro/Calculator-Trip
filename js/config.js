// CONFIG is a global object that stores emission settings, transport metadata,
// carbon credit values and helper methods for datalist population and distance autofill.

const CONFIG = {
  EMISSION_FACTORS: {
    bicycle: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.96
  },

  TRANSPORT_MODES: {
    bicycle: {
      label: 'Bicicleta',
      icon: '🚲',
      color: '#10b981'
    },
    car: {
      label: 'Carro',
      icon: '🚗',
      color: '#059669'
    },
    bus: {
      label: 'Ônibus',
      icon: '🚌',
      color: '#34d399'
    },
    truck: {
      label: 'Caminhão',
      icon: '🚚',
      color: '#3b8216'
    }
  },

  CARBON_CREDIT: {
    KG_PER_CREDIT: 10000,
    PRICE_MIN_BRL: 50,
    PRICE_MAX_BRL: 150
  },

  populateDatalist: function () {
    const dataSource = window.RoutesDB || window.RouterDB;
    if (!dataSource || typeof dataSource.getAllCities !== 'function') {
      return;
    }

    const cities = dataSource.getAllCities();
    this.cityNames = cities;
    const datalist = document.getElementById('cities-list');
    if (!datalist) {
      return;
    }

    datalist.innerHTML = '';
    cities.forEach((city) => {
      const option = document.createElement('option');
      option.value = city;
      datalist.appendChild(option);
    });
  },

  setupDistanceAutofill: function () {
    const originInput = document.getElementById('origin');
    const destinationInput = document.getElementById('destination');
    const distanceInput = document.getElementById('distance');
    const manualCheckbox = document.getElementById('manual-distance');
    const helperText = distanceInput ? distanceInput.parentElement.querySelector('.calculator__helper-text') : null;
    const dataSource = window.RoutesDB || window.RouterDB;
    const originSuggestions = document.getElementById('origin-suggestions');
    const destinationSuggestions = document.getElementById('destination-suggestions');

    if (!originInput || !destinationInput || !distanceInput || !manualCheckbox || !helperText || !originSuggestions || !destinationSuggestions) {
      return;
    }

    const updateHelper = (message, success) => {
      helperText.textContent = message;
      helperText.style.color = success ? 'var(--primary)' : 'var(--text-light)';
    };

    const fillDistance = () => {
      if (manualCheckbox.checked) {
        distanceInput.disabled = false;
        updateHelper('Distância manual ativada. Você pode digitar o valor.', false);
        return;
      }

      const originValue = originInput.value.trim();
      const destinationValue = destinationInput.value.trim();

      if (!originValue || !destinationValue) {
        distanceInput.value = '';
        distanceInput.disabled = true;
        updateHelper('A distância será preenchida automaticamente', false);
        return;
      }

      if (!dataSource || typeof dataSource.findDistance !== 'function') {
        distanceInput.value = '';
        distanceInput.disabled = true;
        updateHelper('Dados de rota indisponíveis. Use inserção manual se necessário.', false);
        return;
      }

      const distance = dataSource.findDistance(originValue, destinationValue);

      if (distance !== null) {
        distanceInput.value = distance;
        distanceInput.disabled = true;
        updateHelper('Distância encontrada e preenchida automaticamente.', true);
      } else {
        distanceInput.value = '';
        distanceInput.disabled = true;
        updateHelper('Rota não encontrada. Marque inserir distância manualmente.', false);
      }
    };


    const getSuggestionItems = (inputValue) => {
      const cityNames = this.cityNames || [];
      const trimmedValue = inputValue.trim().toLowerCase();

      return cityNames.filter((city) => city.toLowerCase().includes(trimmedValue)).slice(0, 7);
    };

    const renderSuggestions = (input, container) => {
      const items = getSuggestionItems(input.value);
      if (!input.value.trim() || items.length === 0) {
        container.classList.add('hidden');
        container.innerHTML = '';
        return;
      }

      container.innerHTML = items
        .map(
          (city) => `
            <button type="button" class="calculator__suggestion-item">${city}</button>
          `
        )
        .join('');
      container.classList.remove('hidden');
    };

    const selectSuggestion = (input, container, city) => {
      input.value = city;
      container.classList.add('hidden');
      fillDistance();
    };

    originInput.addEventListener('focus', () => renderSuggestions(originInput, originSuggestions));
    destinationInput.addEventListener('focus', () => renderSuggestions(destinationInput, destinationSuggestions));
    originInput.addEventListener('input', () => {
      renderSuggestions(originInput, originSuggestions);
      fillDistance();
    });
    destinationInput.addEventListener('input', () => {
      renderSuggestions(destinationInput, destinationSuggestions);
      fillDistance();
    });
    originInput.addEventListener('change', fillDistance);
    destinationInput.addEventListener('change', fillDistance);
    originInput.addEventListener('blur', () => setTimeout(() => originSuggestions.classList.add('hidden'), 150));
    destinationInput.addEventListener('blur', () => setTimeout(() => destinationSuggestions.classList.add('hidden'), 150));

    originSuggestions.addEventListener('click', (event) => {
      const button = event.target.closest('.calculator__suggestion-item');
      if (button) {
        selectSuggestion(originInput, originSuggestions, button.textContent);
      }
    });

    destinationSuggestions.addEventListener('click', (event) => {
      const button = event.target.closest('.calculator__suggestion-item');
      if (button) {
        selectSuggestion(destinationInput, destinationSuggestions, button.textContent);
      }
    });

    const showDatalist = (input) => {
      if (input && input.list && typeof input.list.showPicker === 'function') {
        input.list.showPicker();
      }
    };

    const originDatalistSupported = typeof originInput.list?.showPicker === 'function';
    const destinationDatalistSupported = typeof destinationInput.list?.showPicker === 'function';
    if (originDatalistSupported) {
      originInput.addEventListener('focus', () => showDatalist(originInput));
    }
    if (destinationDatalistSupported) {
      destinationInput.addEventListener('focus', () => showDatalist(destinationInput));
    }

    manualCheckbox.addEventListener('change', () => {
      if (manualCheckbox.checked) {
        distanceInput.disabled = false;
        updateHelper('Distância manual ativada. Você pode digitar o valor.', false);
      } else {
        fillDistance();
      }
    });
  }
};
