# Calendario Semanal de Alimentación

Página web estática para visualizar un plan semanal de alimentación como calendario interactivo. Consultá rápidamente qué comer cada día en desayuno, media mañana, almuerzo, merienda y cena.

Publicada con **GitHub Pages** — funciona como sitio estático sin backend.

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla
- Sin frameworks
- Sin base de datos
- Sin dependencias externas

## Funcionalidades

- **Selector de día**: botones para Lunes a Domingo, cada uno muestra el detalle completo del día.
- **Tarjeta del día**: desayuno, media mañana, almuerzo, merienda y cena con horarios y descripciones.
- **Vista semanal completa**: tabla con todos los días y comidas (desktop) o tarjetas apiladas (mobile).
- **Checkboxes con persistencia**: marcá las comidas completadas. El estado se guarda en localStorage y no se pierde al recargar.
- **Progreso diario y semanal**: indicadores visuales de cuántas comidas llevás completadas.
- **Secciones de referencia**: reglas generales del plan, opciones para variar (proteínas, carbohidratos, frutas) y lista de compras semanal.
- **Imprimir plan**: botón para imprimir o guardar como PDF.
- **Diseño responsive**: optimizado para celular, tablet y escritorio.

## Abrir localmente

1. Cloná el repositorio:

```bash
git clone https://github.com/joseurgilesc/plan-nutrici-n.git
```

2. Abrí el archivo `index.html` en tu navegador:

```bash
open index.html
```

No requiere instalación ni servidor. Funciona abriendo el archivo directamente.

## Publicar en GitHub Pages

1. Subí los archivos al repositorio (ya están si clonaste).
2. Andá a **Settings > Pages** del repositorio en GitHub.
3. En **Source**, seleccioná **Deploy from a branch**.
4. Seleccioná la branch `main` y la carpeta `/root`.
5. Guardá los cambios.
6. GitHub Pages genera un enlace como: `https://joseurgilesc.github.io/plan-nutrici-n/`

## Estructura de archivos

```
├── index.html      # Estructura HTML semántica
├── styles.css      # Estilos y diseño responsive
├── app.js          # Lógica, datos del plan e interactividad
└── README.md       # Este archivo
```

## Personalizar el plan

Los datos del plan semanal están en `app.js` dentro del arreglo `weeklyPlan`. Cada día tiene:

```javascript
{
  id: "monday",
  day: "Lunes",
  meals: [
    { id: "breakfast",   description: "..." },
    { id: "mid-morning", description: "..." },
    { id: "lunch",       description: "..." },
    { id: "snack",       description: "..." },
    { id: "dinner",      description: "..." }
  ]
}
```

Para cambiar comidas, horarios o agregar días, modificá ese arreglo.

## Nota

Las cantidades y alimentos deben seguir las indicaciones de la profesional de salud. Consultá siempre con un profesional antes de comenzar cualquier plan alimenticio.
