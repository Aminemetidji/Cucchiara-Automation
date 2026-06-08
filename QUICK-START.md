# 🚀 Quick Start

## 1. Instalar dependencias
```bash
npm install
```

## 2. Configurar URL de la app
Edita `.env`:
```env
BASE_URL=http://localhost:8080
```

## 3. Ejecutar tests
```bash
npm test
```

## 4. Ver reportes
Abre: `reports/cucumber-report.html`

---

## Estructura Lista para Usar

✅ **Features Gherkin** - En español  
✅ **Page Objects** - BasePage preparado  
✅ **Steps** - Estructura lista para implementar  
✅ **Hooks** - Inicialización/limpieza automática  
✅ **Utilidades** - Helpers y assertions personalizadas  
✅ **Configuración** - Browserify, TypeScript, Playwright  

---

## Próximos Pasos

### Agregar datos-testid en tu Flutter App

En tu código Flutter, agrega identificadores para los elementos:

```dart
FloatingActionButton(
  onPressed: _incrementCounter,
  tooltip: 'Increment',
  child: const Icon(Icons.add),
),
// Envuelve con WebView bridge o agrega atributos HTML
```

### Crear tu primer test

1. Crea un archivo `.feature` en `features/`
2. Implementa los steps en `features/step_definitions/`
3. Crea Page Objects en `pages/`
4. Ejecuta: `npm test`

---

## Comandos Útiles

```bash
# Todos los tests
npm test

# Un navegador específico
npm run test:chrome

# Con interfaz gráfica
npm run test:headed

# Debug mode
npm run test:debug

# Test específico por nombre
npx cucumber-js --name "Nombre del escenario"
```

---

## Ejemplos de Selectores

Para Flutter Web apps, asegúrate de que tu app expone selectores:

```typescript
// En BasePage
readonly myElement = '[data-testid="my-element"]';
readonly buttonByText = 'button:has-text("Enviar")';
readonly linkByPartialText = 'a:has-text("Ir a")';
```

---

## Documentación Completa

Ver `README.md` para:
- Estructura del proyecto
- Best practices
- Troubleshooting
- Configuración avanzada
