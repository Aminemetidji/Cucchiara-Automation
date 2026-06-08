# language: es
Característica: Página de Login - Validaciones sin Credenciales

  Como usuario de Consultas Online
  Quiero validar que la página de login funciona correctamente
  Para asegurar que la interfaz está disponible

  Antecedentes:
    Dado que navego a la página de login

  # Validaciones de elementos visibles
  Escenario: Verificar que la página de login carga correctamente
    Entonces debería ver el título "Consultas Online"
    Y debería ver el campo de email
    Y debería ver el campo de contraseña
    Y debería ver el botón de login

  Escenario: Validar que todos los elementos principales están presentes
    Entonces debería ver el campo de email visible
    Y debería ver el campo de contraseña visible
    Y debería ver el botón de login visible
    Y debería ver el campo de email habilitado
    Y debería ver el campo de contraseña habilitado

  # Validaciones de campos vacíos
  Escenario: Intentar enviar formulario vacío
    Cuando hago clic en el botón de login sin ingresar datos
    Entonces debería ver un mensaje de error o validación

  Escenario: Enviar solo email sin contraseña
    Cuando ingreso email sin contraseña
    Y hago clic en el botón de login
    Entonces debería ver una validación del campo de contraseña

  Escenario: Enviar solo contraseña sin email
    Cuando ingreso contraseña sin email
    Y hago clic en el botón de login
    Entonces debería ver una validación del campo de email

  # Validaciones de formato
  Escenario: Validar que email inválido muestre error
    Cuando ingreso un email con formato inválido
    Y hago clic en el botón de login
    Entonces debería ver un mensaje de error de email inválido

  Escenario: Validar que contraseña vacía se valide
    Cuando ingreso un email válido
    Y dejo la contraseña vacía
    Y hago clic en el botón de login
    Entonces debería ver una validación de contraseña

  # Validaciones de enlaces
  Escenario: Verificar que existe enlace de "Olvidé contraseña"
    Entonces debería poder ver el enlace de recuperación de contraseña

  Escenario: Verificar que existe opción de registro
    Entonces debería poder ver el enlace de registro

  # Validaciones de seguridad
  Escenario: Verificar que campo de contraseña oculta el texto
    Cuando ingreso contraseña en el campo
    Entonces el texto debería estar oculto (asteriscos/puntos)

  Escenario: Validar que los campos no tienen autocompletar visible al cargar
    Entonces los campos debería estar vacíos al cargar la página

  # Validaciones de responsividad
  Escenario: Verificar que el formulario es legible
    Entonces todos los campos debería ser accesibles
    Y el botón de login debería ser clickeable
    Y el texto debería ser legible

  # Validación de navegación
  Escenario: Verificar que página está en URL correcta
    Entonces debería estar en la URL de login
    Y debería ver que el dominio es dev.consultasonline.cucchiara.com.ar

  # Validaciones de comportamiento
  Escenario: Validar que se puede ingresar texto en ambos campos
    Cuando ingreso texto en el campo de email
    Entonces debería ver el texto ingresado
    Cuando ingreso texto en el campo de contraseña
    Entonces debería ver el campo activo

  @skip
  Escenario: Validar mensajes de error específicos
    Cuando intento login con credenciales inválidas
    Entonces debería ver un mensaje de error específico
    Y el mensaje debería indicar qué es incorrecto
