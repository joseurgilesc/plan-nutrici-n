/* ============================================================
   Calendario Semanal de Alimentación — app.js
   Planificador interactivo con persistencia en localStorage
   ============================================================ */

'use strict';

// ------------------------------------------------------------
// CONSTANTES
// ------------------------------------------------------------

/** IDs de las comidas en orden */
const MEAL_IDS = ['breakfast', 'mid-morning', 'lunch', 'snack', 'dinner'];

/** Metadatos de cada comida */
const MEAL_META = {
  breakfast:  { title: 'Desayuno',     time: '6:00 a 8:00 am',   emoji: '\u2600\uFE0F' },
  'mid-morning': { title: 'Media mañana', time: '10:00 a 11:00 am', emoji: '\uD83E\uDD5C' },
  lunch:      { title: 'Almuerzo',     time: '1:00 a 2:00 pm',   emoji: '\uD83E\uDD57' },
  snack:      { title: 'Merienda',     time: '4:00 a 5:00 pm',   emoji: '\uD83D\uDCA7' },
  dinner:     { title: 'Cena',         time: '7:00 a 9:00 pm',   emoji: '\uD83C\uDF19' }
};

/** Prefijo para claves en localStorage */
const LS_PREFIX = 'dieta-';

// ------------------------------------------------------------
// DATOS DEL PLAN SEMANAL
// ------------------------------------------------------------

/**
 * weeklyPlan — Arreglo con los 7 días de la semana.
 * Cada día tiene: id, day (nombre en español), meals (arreglo de 5 comidas).
 */
const weeklyPlan = [
  {
    id: 'monday',
    day: 'Lunes',
    meals: [
      { id: 'breakfast',   description: 'Leche semidescremada deslactosada con chocolate orgánico + 2 huevos + pan integral + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: '6 a 8 onzas de puré de camote + 120 g de pavo + ensalada variada de vegetales con aceite de oliva, limón y sal + fruta a elegir: 1 manzana, 1 pera, 2 duraznos, 1/2 pitahaya o 1/2 guineo.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '120 g de pollo + 6 a 8 onzas de papa + ensalada con aceite de oliva + 1 fruta.' }
    ]
  },
  {
    id: 'tuesday',
    day: 'Martes',
    meals: [
      { id: 'breakfast',   description: 'Yogur griego dietético + queso ricotta bajo en grasa + tostadas integrales + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: 'Crema de brócoli + 120 g de pollo + 6 a 8 onzas de papa + ensalada variada de vegetales con aceite de oliva, limón y sal + fruta a elegir: 1/2 guineo, 2 kiwis o 2 tunas.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '120 g de pescado + 6 a 8 onzas de arroz + ensalada con aceite de oliva + 1 fruta.' }
    ]
  },
  {
    id: 'wednesday',
    day: 'Miércoles',
    meals: [
      { id: 'breakfast',   description: 'Leche de almendras o leche de soya + 1 huevo + 1 oz de queso bajo en grasa + avena en hojuelas + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: '120 g de carne de res al jugo + 8 onzas de arroz + ensalada variada de vegetales con aceite de oliva, limón y sal + fruta a elegir: 5 fresas, 1 mandarina, 10 uvas o 1 naranja.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '3 cucharadas soperas de atún en aceite de oliva + 6 a 8 onzas de verde o plátano + ensalada con aceite de oliva + 1 fruta.' }
    ]
  },
  {
    id: 'thursday',
    day: 'Jueves',
    meals: [
      { id: 'breakfast',   description: 'Leche semidescremada deslactosada + 2 huevos duros + pan árabe integral + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: '120 g de pescado + 6 a 8 onzas de verde + ensalada variada de vegetales con aceite de oliva, limón y sal + 1 taza de papaya, melón, sandía o piña.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '120 g de lomo de chancho + 6 a 8 onzas de yuca + ensalada con aceite de oliva + 1 fruta.' }
    ]
  },
  {
    id: 'friday',
    day: 'Viernes',
    meals: [
      { id: 'breakfast',   description: 'Yogur griego dietético + 2 oz de queso ricotta + galletas integrales + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: '8 camarones + 6 a 8 onzas de arroz + ensalada variada de vegetales con aceite de oliva, limón y sal + 1 pepino dulce o 3 caimitos.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '120 g de pollo + 6 a 8 onzas de tallarines o arroz + ensalada con aceite de oliva + 1 fruta.' }
    ]
  },
  {
    id: 'saturday',
    day: 'Sábado',
    meals: [
      { id: 'breakfast',   description: 'Leche de soya o leche de almendras + 2 huevos revueltos + pan integral + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: '120 g de lomo de chancho + 6 a 8 onzas de mote + ensalada variada de vegetales con aceite de oliva, limón y sal + 15 ciruelas o 1/2 guineo.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '120 g de pescado + 6 a 8 onzas de papa o yuca + ensalada con aceite de oliva + 1 fruta.' }
    ]
  },
  {
    id: 'sunday',
    day: 'Domingo',
    meals: [
      { id: 'breakfast',   description: 'Leche semidescremada o yogur griego dietético + 1 huevo + queso bajo en grasa + avena o pan integral + 1 fruta.' },
      { id: 'mid-morning', description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'lunch',       description: '120 g de pescado en ceviche + 6 a 8 onzas de yuca cocinada + ensalada variada de vegetales con aceite de oliva, limón y sal + fruta a elegir: 1/4 de chirimoya, zapote o 1 mango pequeño.' },
      { id: 'snack',       description: '5 nueces o 10 almendras o 15 pistachos o 10 avellanas + 2 medidas de Glucerna en 1 taza de agua.' },
      { id: 'dinner',      description: '120 g de carne de res o pollo + 6 a 8 onzas de granos secos + ensalada con aceite de oliva + 1 fruta.' }
    ]
  }
];

// ------------------------------------------------------------
// DATOS AUXILIARES (ya están en el HTML estático, se incluyen
// como referencia para facilitar futuras modificaciones)
// ------------------------------------------------------------

const foodOptions = {
  proteins: ['Pollo', 'Pavo', 'Pescado', 'Carne de res', 'Lomo de chancho', 'Atún en aceite de oliva', 'Camarones', 'Cangrejo'],
  carbs: ['Arroz', 'Papa', 'Yuca', 'Verde', 'Plátano', 'Mote', 'Tallarines', 'Granos secos', 'Camote'],
  fruits: ['Manzana', 'Pera', 'Durazno', 'Pitahaya', 'Guineo', 'Kiwi', 'Tuna', 'Fresas', 'Mandarina', 'Uvas', 'Naranja', 'Papaya', 'Melón', 'Sandía', 'Piña', 'Pepino dulce', 'Caimito', 'Ciruelas', 'Chirimoya', 'Zapote', 'Mango pequeño'],
  vegetables: ['Lechuga', 'Tomate', 'Pepino', 'Zanahoria', 'Brócoli', 'Cebolla', 'Pimiento', 'Limón'],
  dairy: ['Leche semidescremada deslactosada', 'Chocolate orgánico', 'Leche de almendras', 'Leche de coco', 'Yogur griego dietético', 'Leche de soya', 'Queso bajo en grasa', 'Queso ricotta bajo en grasa'],
  nuts: ['Nueces', 'Almendras', 'Pistachos', 'Avellanas'],
  other: ['Aceite de oliva extra virgen', 'Sal', 'Glucerna']
};

const shoppingList = { ...foodOptions };

// ------------------------------------------------------------
// UTILIDADES
// ------------------------------------------------------------

/**
 * Genera la clave de localStorage para una comida específica.
 * @param {string} dayId  — ID del día (ej. "monday")
 * @param {string} mealId — ID de la comida (ej. "breakfast")
 * @returns {string} Clave en formato "dieta-{dayId}-{mealId}"
 */
function lsKey(dayId, mealId) {
  return LS_PREFIX + dayId + '-' + mealId;
}

/**
 * Lee un valor booleano de localStorage.
 * Retorna false si la clave no existe o si hay un error.
 * @param {string} key
 * @returns {boolean}
 */
function lsGet(key) {
  try {
    return localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

/**
 * Escribe un valor booleano en localStorage.
 * @param {string} key
 * @param {boolean} value
 */
function lsSet(key, value) {
  try {
    localStorage.setItem(key, value ? 'true' : 'false');
  } catch {
    // localStorage no disponible — se ignora silenciosamente
  }
}

/**
 * Elimina una clave de localStorage.
 * @param {string} key
 */
function lsRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // localStorage no disponible — se ignora silenciosamente
  }
}

// ------------------------------------------------------------
// FUNCIONES PRINCIPALES
// ------------------------------------------------------------

/**
 * renderDay — Renderiza las comidas de un día en #meals-container.
 * @param {string} dayId — ID del día a mostrar (ej. "monday")
 */
function renderDay(dayId) {
  // Buscar el día en weeklyPlan
  const dayData = weeklyPlan.find(function (d) { return d.id === dayId; });
  if (!dayData) return;

  // Referencias al DOM
  const titleEl = document.querySelector('.day-title');
  const container = document.getElementById('meals-container');

  // Actualizar título del día
  titleEl.textContent = dayData.day;

  // Vaciar el contenedor
  container.innerHTML = '';

  // Construir cada tarjeta de comida
  dayData.meals.forEach(function (meal) {
    const key = lsKey(dayId, meal.id);
    const checked = lsGet(key);
    const meta = MEAL_META[meal.id];

    // Clases adicionales si está completada
    var cardClass = 'meal-card';
    if (checked) cardClass += ' checked';

    // Template de la tarjeta
    var html =
      '<div class="' + cardClass + '">' +
        '<div class="meal-header">' +
          '<input type="checkbox" class="meal-checkbox" id="check-' + dayId + '-' + meal.id + '"' + (checked ? ' checked' : '') + '>' +
          '<span class="meal-emoji">' + meta.emoji + '</span>' +
          '<div class="meal-info">' +
            '<h3 class="meal-title">' + meta.title + '</h3>' +
            '<span class="meal-time">' + meta.time + '</span>' +
          '</div>' +
        '</div>' +
        '<p class="meal-description">' + meal.description + '</p>' +
      '</div>';

    container.insertAdjacentHTML('beforeend', html);

    // Asignar evento change al checkbox
    var checkbox = document.getElementById('check-' + dayId + '-' + meal.id);
    checkbox.addEventListener('change', function () {
      handleCheck(dayId, meal.id);
    });
  });

  // Actualizar barra de progreso
  updateProgress();
}

/**
 * renderWeeklyTable — Genera la vista semanal completa.
 * En desktop: tabla HTML (#weekly-table).
 * En mobile: tarjetas apiladas (.weekly-cards-container).
 */
function renderWeeklyTable() {
  var table = document.getElementById('weekly-table');
  var wrapper = document.getElementById('weekly-table-wrapper');

  // ---- Tabla (desktop) ----
  // Crear thead si no existe
  var thead = table.querySelector('thead');
  if (!thead) {
    thead = document.createElement('thead');
    thead.innerHTML =
      '<tr>' +
        '<th>D\u00eda</th>' +
        '<th>Desayuno</th>' +
        '<th>Media ma\u00f1ana</th>' +
        '<th>Almuerzo</th>' +
        '<th>Merienda</th>' +
        '<th>Cena</th>' +
      '</tr>';
    table.appendChild(thead);
  }

  // Crear/reiniciar tbody
  var tbody = table.querySelector('tbody');
  if (tbody) {
    tbody.innerHTML = '';
  } else {
    tbody = document.createElement('tbody');
    table.appendChild(tbody);
  }

  // Generar una fila por día
  weeklyPlan.forEach(function (dayData) {
    var cells = '<td class="day-cell">' + dayData.day + '</td>';

    dayData.meals.forEach(function (meal) {
      var meta = MEAL_META[meal.id];
      cells += '<td>' + meta.emoji + ' ' + meta.title + '</td>';
    });

    var row = document.createElement('tr');
    row.innerHTML = cells;
    tbody.appendChild(row);
  });

  // ---- Tarjetas semanales (mobile) ----
  // Buscar o crear el contenedor de tarjetas
  var cardsContainer = wrapper.querySelector('.weekly-cards-container');
  if (!cardsContainer) {
    cardsContainer = document.createElement('div');
    cardsContainer.className = 'weekly-cards-container';
    wrapper.appendChild(cardsContainer);
  }
  cardsContainer.innerHTML = '';

  weeklyPlan.forEach(function (dayData) {
    var cardHtml = '<div class="weekly-card">' +
      '<h3 class="weekly-card-title">' + dayData.day + '</h3>';

    dayData.meals.forEach(function (meal) {
      var meta = MEAL_META[meal.id];
      cardHtml += '<div class="weekly-card-meal">' +
        '<span class="meal-emoji">' + meta.emoji + '</span> ' +
        '<strong>' + meta.title + '</strong>: ' +
        '<span class="weekly-card-desc">' + meal.description + '</span>' +
      '</div>';
    });

    cardHtml += '</div>';
    cardsContainer.insertAdjacentHTML('beforeend', cardHtml);
  });
}

/**
 * toggleWeekView — Muestra u oculta la tabla semanal completa.
 */
function toggleWeekView() {
  var wrapper = document.getElementById('weekly-table-wrapper');
  var btn = document.getElementById('toggle-week-btn');

  wrapper.classList.toggle('visible');

  if (wrapper.classList.contains('visible')) {
    btn.textContent = 'Ocultar semana';
  } else {
    btn.textContent = 'Ver semana completa';
  }
}

/**
 * handleCheck — Procesa el cambio de estado de un checkbox.
 * @param {string} dayId  — ID del día
 * @param {string} mealId — ID de la comida
 */
function handleCheck(dayId, mealId) {
  var checkbox = document.getElementById('check-' + dayId + '-' + mealId);
  if (!checkbox) return;

  var checked = checkbox.checked;
  var key = lsKey(dayId, mealId);

  // Persistir en localStorage
  lsSet(key, checked);

  // Actualizar clase visual en la tarjeta
  var card = checkbox.closest('.meal-card');
  if (card) {
    if (checked) {
      card.classList.add('checked');
    } else {
      card.classList.remove('checked');
    }
  }

  // Actualizar progreso
  updateProgress();
}

/**
 * updateProgress — Calcula y actualiza el progreso diario y semanal.
 * Progreso diario: checkboxes del día actual en localStorage.
 * Progreso semanal: total de checkboxes en localStorage (35 máximo).
 */
function updateProgress() {
  // Determinar el día actual visible
  var activeBtn = document.querySelector('.day-btn.active');
  var currentDayId = activeBtn ? activeBtn.getAttribute('data-day') : 'monday';

  // ---- Progreso diario ----
  var dailyDone = 0;
  MEAL_IDS.forEach(function (mealId) {
    var key = lsKey(currentDayId, mealId);
    if (lsGet(key)) dailyDone++;
  });

  var dailyEl = document.getElementById('daily-progress');
  dailyEl.textContent = 'Progreso del día: ' + dailyDone + ' de 5 comidas completadas';

  var bar = document.getElementById('daily-progress-fill');
  var percent = (dailyDone / 5) * 100;
  bar.style.width = percent + '%';
  bar.setAttribute('aria-valuenow', dailyDone);

  // ---- Progreso semanal ----
  var weeklyDone = 0;
  weeklyPlan.forEach(function (dayData) {
    dayData.meals.forEach(function (meal) {
      var key = lsKey(dayData.id, meal.id);
      if (lsGet(key)) weeklyDone++;
    });
  });

  var weeklyEl = document.getElementById('weekly-progress');
  weeklyEl.textContent = 'Progreso semanal: ' + weeklyDone + ' de 35 comidas completadas';
}

/**
 * clearWeek — Limpia todo el progreso de la semana.
 * Pide confirmación antes de borrar.
 */
function clearWeek() {
  if (!confirm('¿Estás seguro de limpiar todo el progreso de la semana?')) return;

  // Eliminar todas las claves "dieta-" de localStorage
  try {
    var keysToRemove = [];
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf(LS_PREFIX) === 0) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(function (key) {
      lsRemove(key);
    });
  } catch {
    // localStorage no disponible
  }

  // Re-renderizar el día actual
  var activeBtn = document.querySelector('.day-btn.active');
  var currentDayId = activeBtn ? activeBtn.getAttribute('data-day') : 'monday';
  renderDay(currentDayId);

  // Actualizar progreso
  updateProgress();
}

/**
 * printPlan — Ejecuta la impresión del navegador.
 */
function printPlan() {
  window.print();
}

// ------------------------------------------------------------
// INICIALIZACIÓN
// ------------------------------------------------------------

/**
 * init — Configura todos los eventos y renderiza la vista inicial.
 */
function init() {
  // ---- Botones de navegación de días ----
  var dayBtns = document.querySelectorAll('.day-btn');
  dayBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Remover clase active de todos
      dayBtns.forEach(function (b) { b.classList.remove('active'); });
      // Activar el botón clickeado
      btn.classList.add('active');
      // Renderizar el día seleccionado
      var dayId = btn.getAttribute('data-day');
      renderDay(dayId);
    });
  });

  // ---- Botón de toggle de vista semanal ----
  var toggleBtn = document.getElementById('toggle-week-btn');
  toggleBtn.addEventListener('click', toggleWeekView);

  // ---- Botón de imprimir ----
  var printBtn = document.getElementById('print-btn');
  printBtn.addEventListener('click', printPlan);

  // ---- Botón de limpiar semana ----
  var clearBtn = document.getElementById('clear-week-btn');
  clearBtn.addEventListener('click', clearWeek);

  // ---- Renderizar vista inicial ----
  renderDay('monday');
  renderWeeklyTable();
  updateProgress();
}

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', init);
