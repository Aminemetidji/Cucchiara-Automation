# Framework de Testing Playwright + Cucumber para Flutter Web

Framework completo para testing automatizado de aplicaciones Flutter Web usando Playwright, Cucumber/BDD y TypeScript.

## 📋 Características

- ✅ BDD con Cucumber (Gherkin)
- ✅ Page Object Model para mantenibilidad
- ✅ TypeScript para type safety
- ✅ Soporte multi-navegador (Chromium, Firefox, WebKit)
- ✅ Reportes HTML y JSON
- ✅ Ejecución paralela
- ✅ Screenshots automáticos en fallos

## 🚀 Instalación

```bash
npm install
```

## ⚙️ Configuración

Edita `.env` para personalizar:

```env
BASE_URL=http://localhost:8080
BROWSER=chromium
HEADLESS=true
SLOW_MO=0
```

## 📁 Estructura del Proyecto

```
.
├── features/                  # Archivos .feature (Gherkin)
│   └── step_definitions/     # Implementación de pasos
├── pages/                     # Page Objects
│   └── BasePage.ts
├── support/                   # Configuración y hooks
│   ├── browser-context.ts
│   └── hooks.ts
├── utils/                     # Utilidades generales
│   └── test-utils.ts
├── reports/                   # Reportes generados
├── .env                       # Variables de entorno
├── cucumber.js               # Configuración de Cucumber
├── tsconfig.json            # Configuración de TypeScript
└── package.json
```

## 🧪 Ejecutar Tests

### Todos los tests
```bash
npm test
```

### Navegador específico
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Modo debug
```bash
npm run test:debug
```

### Con navegador visible
```bash
npm run test:headed
```

## 📊 Reportes

Los reportes se generan en `reports/`:
- `cucumber-report.html` - Reporte visual
- `cucumber-report.json` - Datos en JSON
- `screenshots/` - Capturas en fallos

## 🔧 Agregar Nuevos Tests

### 1. Crear archivo .feature

```gherkin
Característica: Nueva funcionalidad

  Escenario: Descripción del test
    Dado que hago algo
    Cuando hago otra cosa
    Entonces debería ver un resultado
```

### 2. Implementar Page Object

```typescript
// pages/NewPage.ts
export class NewPage extends BasePage {
  readonly elemento = 'selector-aqui';
  
  async accion(): Promise<void> {
    await this.click(this.elemento);
  }
}
```

### 3. Implementar Steps

```typescript
// features/step_definitions/new.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';

Given('paso inicial', async function () {
  // implementar
});
```

## 💡 Best Practices

1. **Selectores específicos**: Usa `data-testid` en Flutter Web
2. **Waits inteligentes**: Evita hardcoded delays
3. **Page Objects**: Mantén selectores centralizados
4. **Datos aislados**: Limpia state entre tests
5. **Nombres claros**: Usa lenguaje natural en Gherkin

## 🎯 Selectores para Flutter Web

Flutter Web renderiza como HTML. Usa:

```html
<!-- Agregado en Flutter -->
<button data-testid="fab">+</button>
<div data-testid="counter-text">0</div>
```

Accede desde TypeScript:
```typescript
const selector = '[data-testid="fab"]';
```

## 🔍 Debugging

Para debuggear un test específico:

```bash
npm run test:debug
```

Luego abre: `chrome://inspect`

## 🤝 Dependencias Principales

- `@playwright/test` - Testing framework
- `@cucumber/cucumber` - BDD runner
- `typescript` - Type checking

## 📄 Licencia

MIT

## 🆘 Troubleshooting

**Error: "Base URL no está disponible"**
```bash
# Asegúrate que la app Flutter Web está corriendo
# O configura BASE_URL correctamente en .env
```

**Tests lentos**
```bash
# Aumenta workers en cucumber.js
parallel: 4
```

**Selectores no encontrados**
```bash
# Verifica en DevTools de Flutter Web
# Usa: page.locator('selector').screenshot()
```
