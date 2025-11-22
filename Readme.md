# 🏎️ Automatización de Registro de Usuarios – Buggy Cars (Playwright)

Este proyecto contiene la automatización de pruebas funcionales para el módulo de **Registro de Usuario** del sitio  
**https://buggy.justtestit.org/register**, utilizando Playwright Test Runner.

El trabajo incluye:  
- 5 casos de prueba automatizados  
- Validaciones reales observadas en la aplicación  
- Manejo de validaciones del frontend y backend  
- Reporte de errores encontrados  
- Documentación completa del proyecto  

---

## 📌 1. Objetivo del Proyecto

Automatizar los casos de prueba definidos en la historia de usuario:

**Como** usuario del sitio Buggy Cars  
**Quiero** registrar mi usuario y clave  
**Para** poder crear mis credenciales de acceso  

**Criterios de aceptación:**
1. Todos los campos (Login, First Name, Last Name, Password) son obligatorios.  
2. La contraseña debe tener mínimo 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial.  
3. Un usuario solo puede registrarse una vez (login único).

---

## 📦 2. Tecnologías Utilizadas
- **Node.js**
- **Playwright Test**
- **JavaScript ESModules**
- Uso de **getByRole** y **getByLabel** según buenas prácticas de accesibilidad

---

## 🛠️ 3. Instalación del Proyecto

1. Clonar el repositorio  
2. Instalar dependencias:

```bash
npm install


Instalar navegadores de Playwright:

npx playwright install

▶️ 4. Ejecutar las pruebas
npx playwright test


Para abrir el reporte HTML:

npx playwright show-report

📂 5. Estructura del Proyecto
/tests
   recup.spec.js     # Archivo principal con los 5 casos de prueba
README.md            # Documentación del proyecto

 6. Casos de Prueba Automatizados
✅ CP01 – Registro exitoso

Valida que un usuario puede registrarse correctamente si todos los campos cumplen los requisitos.

Resultado esperado:
✔ "Registration is successful"

✅ CP02 – Formulario inválido con campos vacíos

Verifica que el formulario no permite registrar si los campos requeridos están vacíos.

Resultado esperado:
✔ Botón Register deshabilitado
✔ Inputs con clase ng-invalid

✅ CP03 – Contraseña débil no permite activar el registro

Se valida que el backend rechaza una contraseña débil (ej: “12345”), incluso si el frontend habilita el botón.

Resultado esperado:
✔ El sistema responde con mensaje real de AWS Cognito, ejemplo:
"InvalidParameter: minimum field size of 6"

⚠️ CP04 – Contraseña sin requisitos mínimos

Contraseña válida en formato pero sin cumplir políticas (ej: no tiene símbolo).

Resultado esperado:
✔ Backend rechaza el registro
✔ Mensaje del sistema indicando violación de política de contraseña

⚠️ CP05 – Usuario duplicado no se puede registrar

Valida que el sistema evita registrar un login ya existente.

Resultado esperado (variable):
✔ Mensaje relacionado a usuario duplicado:

"Username already exists"

"User already exists"

"Login failed"

"InvalidParameter"

Debido a comportamiento inconsistente del backend.

🐞 7. Reporte de Errores (Bugs Reales Observados)
❗ BUG-001 – El botón Register se habilita con contraseñas inválidas

Severidad: Baja
Descripción: El frontend marca la contraseña débil como “ng-valid” aunque debería bloquear el registro.
Impacto: El backend rechaza, provocando mensajes de error.

❗ BUG-002 – No existen mensajes de validación visual para campos vacíos

Severidad: Media
Solo se muestra borde rojo, pero no se muestran mensajes como “Field is required”.



❗ BUG-003 – El frontend y backend no comparten la misma política de validación

Severidad: Alta
El frontend acepta contraseñas que el backend rechaza.

📌 8. Notas Importantes

El sitio utiliza AWS Cognito para validaciones del backend.

Algunos mensajes de error no están controlados por el frontend, sino devueltos directamente por Cognito.

El botón Register se habilita fácilmente incluso si la contraseña NO cumple las reglas → Bug confirmado.

La automatización usa selectores getByRole y getByLabel, idénticos a los generados por Playwright Codegen.

✒️ 9. Autor

Proyecto elaborado por Anthoni, como parte de la evaluación de automatización con Playwright.