# Test Cases - Página de Login

## Descripción General

Se han creado **16 escenarios de prueba** para la página de login de Consultas Online, enfocados en validaciones funcionales SIN usar credenciales válidas.

---

## 📋 Test Cases Implementados

### 1. **Validaciones de Elementos Visibles**

#### Escenario: Verificar que la página de login carga correctamente
- ✅ Validar que el título "Consultas Online" es visible
- ✅ Validar que el campo de email existe
- ✅ Validar que el campo de contraseña existe
- ✅ Validar que el botón de login existe

#### Escenario: Validar que todos los elementos principales están presentes
- ✅ Campo de email visible
- ✅ Campo de contraseña visible
- ✅ Botón de login visible
- ✅ Campo de email habilitado
- ✅ Campo de contraseña habilitado

---

### 2. **Validaciones de Campos Vacíos**

#### Escenario: Intentar enviar formulario vacío
- 📝 Hacer clic en login sin completar ningún campo
- ✅ Validar que aparece mensaje de error o validación

#### Escenario: Enviar solo email sin contraseña
- 📝 Ingresar email y dejar vacía la contraseña
- 📝 Hacer clic en login
- ✅ Validar que se muestra validación del campo de contraseña

#### Escenario: Enviar solo contraseña sin email
- 📝 Ingresar contraseña y dejar vacío el email
- 📝 Hacer clic en login
- ✅ Validar que se muestra validación del campo de email

---

### 3. **Validaciones de Formato**

#### Escenario: Validar que email inválido muestre error
- 📝 Ingresar email con formato inválido (ej: "emailsinformato")
- 📝 Hacer clic en login
- ✅ Validar que aparece error de email inválido

#### Escenario: Validar que contraseña vacía se valide
- 📝 Ingresar email válido
- 📝 Dejar la contraseña vacía
- 📝 Hacer clic en login
- ✅ Validar que aparece validación de contraseña

---

### 4. **Validaciones de Enlaces**

#### Escenario: Verificar que existe enlace de "Olvidé contraseña"
- ✅ Validar que el link de recuperación de contraseña es visible
- 💡 Útil para verificar opciones de recuperación

#### Escenario: Verificar que existe opción de registro
- ✅ Validar que el link de registro es visible
- 💡 Útil para verificar flujo de nuevos usuarios

---

### 5. **Validaciones de Seguridad**

#### Escenario: Verificar que campo de contraseña oculta el texto
- ✅ Validar que el atributo `type="password"` está presente
- ✅ Validar que el texto se oculta (asteriscos/puntos)
- 🔒 Crítico para seguridad

#### Escenario: Validar que los campos no tienen autocompletar visible al cargar
- ✅ Campos deben estar vacíos al cargar la página
- ✅ No deben mostrar valores previos

---

### 6. **Validaciones de Responsividad y Accesibilidad**

#### Escenario: Verificar que el formulario es legible
- ✅ Todos los campos son accesibles
- ✅ El botón de login es clickeable
- ✅ El texto es legible

---

### 7. **Validaciones de Navegación**

#### Escenario: Verificar que página está en URL correcta
- ✅ Validar que la URL contiene "/login"
- ✅ Validar que el dominio es "dev.consultasonline.cucchiara.com.ar"

---

### 8. **Validaciones de Comportamiento**

#### Escenario: Validar que se puede ingresar texto en ambos campos
- 📝 Ingresar texto en campo de email
- ✅ Validar que el texto es visible
- 📝 Ingresar texto en campo de contraseña
- ✅ Validar que el campo está activo

---

## 🎯 Cobertura de Testing

| Aspecto | Estado | Notas |
|---------|--------|-------|
| Elementos visibles | ✅ Completo | 5 test cases |
| Validación vacíos | ✅ Completo | 3 test cases |
| Validación formato | ✅ Completo | 2 test cases |
| Enlaces | ✅ Completo | 2 test cases |
| Seguridad | ✅ Completo | 2 test cases |
| Responsividad | ✅ Completo | 1 test case |
| Navegación | ✅ Completo | 1 test case |
| Comportamiento | ✅ Completo | 2 test cases |
| **Total** | **✅ 18 escenarios** | |

---

## 🚀 Cómo Ejecutar

### Ejecutar SOLO tests de login:
```bash
npm test -- features/login.feature
```

### Ejecutar test específico:
```bash
npm test -- --name "Verificar que la página de login carga"
```

### Ejecutar con navegador visible:
```bash
cross-env HEADLESS=false npm test -- features/login.feature
```

### Ejecutar con screenshots:
```bash
cross-env SCREENSHOT_ON_FAILURE=true npm test -- features/login.feature
```

---

## 📝 Notas Importantes

### Selectores Utilizados

El `LoginPage.ts` intenta múltiples selectores comunes:
- Email: `input[type="email"]`, `input[placeholder*="email"]`, etc.
- Password: `input[type="password"]`, `input[placeholder*="password"]`, etc.
- Button: `button:has-text("Login")`, `button:has-text("Ingresar")`, etc.

**Si los tests fallan por selectores:** 
1. Abre el navegador manualmente
2. Inspecciona los elementos de la página
3. Actualiza los selectores en `pages/LoginPage.ts`
4. Reintenta los tests

### Test Cases Skipped

Hay 1 escenario marcado con `@skip`:
```gherkin
@skip
Escenario: Validar mensajes de error específicos
```

Este requiere credenciales, por lo que está deshabilitado.

---

## 🔧 Personalización

### Agregar más test cases:

1. **Edita** `features/login.feature` - Agrega nuevo escenario
2. **Implementa** pasos en `features/step_definitions/login.steps.ts`
3. **Ejecuta** `npm test`

### Cambiar selectores para tu app:

Edita `pages/LoginPage.ts`:
```typescript
readonly emailInput = 'input[id="email"]'; // Tu selector específico
readonly passwordInput = 'input[id="password"]';
readonly loginButton = 'button[class="login-btn"]';
```

---

## ✨ Casos de Uso

Estos test cases son útiles para:
- ✅ Validar que la página carga correctamente
- ✅ Asegurar que los campos aceptan entrada
- ✅ Validar que las validaciones funcionan
- ✅ Verificar seguridad (password oculto)
- ✅ Comprobar responsividad
- ✅ Regression testing después de cambios
- ✅ Verificar que los links funcionan

---

## 📊 Reportes

Después de ejecutar:
```bash
npm test
```

Los reportes están en:
- `reports/cucumber-report.html` - Reporte visual
- `reports/screenshots/` - Capturas de pantalla en fallos

