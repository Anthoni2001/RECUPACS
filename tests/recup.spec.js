import { test, expect } from '@playwright/test';

test.describe('Registro de Usuario - Buggy Cars JustTestIt', () => {

  const url = 'https://buggy.justtestit.org/register';

  async function llenarFormulario(page, data) {
    await page.getByLabel('Login').fill(data.login || '');
    await page.getByRole('textbox', { name: 'First Name' }).fill(data.first || '');
    await page.getByRole('textbox', { name: 'Last Name' }).fill(data.last || '');
    await page.getByRole('textbox', { name: 'Password', exact: true }).fill(data.pass || '');
    await page.getByRole('textbox', { name: 'Confirm Password' }).fill(data.confirm || '');
  }

  // CP01 – Registro exitoso
  test('CP01 – Registro exitoso', async ({ page }) => {
    await page.goto(url);

    const username = 'user' + Date.now();
    const password = 'Password!123';

    await llenarFormulario(page, {
      login: username,
      first: 'Anthoni',
      last: 'Sanchez',
      pass: password,
      confirm: password
    });

    await page.getByRole('button', { name: 'Register' }).click();

    await expect(page.getByText('Registration is successful')).toBeVisible();
  });

  // CP02 – Formulario vacío → botón deshabilitado
  test("CP02 – Formulario inválido con campos vacíos", async ({ page }) => {
    await page.goto(url);

    await expect(page.getByRole("button", { name: "Register" })).toBeDisabled();

    // Campos marcados como inválidos al cargar
    await expect(page.getByLabel("Login")).toHaveClass(/ng-invalid/);
    await expect(page.getByRole("textbox", { name: "First Name" })).toHaveClass(/ng-invalid/);
    await expect(page.getByRole("textbox", { name: "Last Name" })).toHaveClass(/ng-invalid/);
  });

test("CP03 – Contraseña débil no permite activar el registro (mensaje del sistema)", async ({ page }) => {
  await page.goto(url);

  await llenarFormulario(page, {
    login: "weak" + Date.now(),
    first: "Test",
    last: "User",
    pass: "12345",          // débil
    confirm: "12345"
  });

  await page.getByRole("button", { name: "Register" }).click();

  // VALIDACIÓN REAL: el backend rechaza la contraseña débil
  await expect(
    page.getByText(
      "InvalidParameter: 1 validation error(s) found. - minimum field size of 6, SignUpInput.Password.",
      { exact: false }
    )
  ).toBeVisible();
});


  // CP04 – Contraseña sin requisitos mínimos → botón NO se habilita
  test("CP04 – Contraseña sin requisitos sigue inválida", async ({ page }) => {
    await page.goto(url);

    await page.getByLabel("Login").fill("test" + Date.now());
    await page.getByRole("textbox", { name: "First Name" }).fill("Weak");
    await page.getByRole("textbox", { name: "Last Name" }).fill("Security");

    await page.getByRole("textbox", { name: "Password", exact: true }).fill("12345");
    await page.getByRole("textbox", { name: "Confirm Password" }).fill("12345");

    await page.getByRole("button", { name: "Register" }).click();

    // VALIDACIÓN REAL: El servidor rechaza por contraseña corta
    await expect(
      page.getByText(/minimum field size of 6|not long enough/i)
    ).toBeVisible();
  });

test("CP05 – Usuario duplicado no se puede registrar", async ({ page }) => {
  await page.goto(url);

  const duplicateUser = "anthoni"; // login existente

  await llenarFormulario(page, {
    login: duplicateUser,
    first: "Test",
    last: "Duplicate",
    pass: "Password!123",
    confirm: "Password!123"
  });

  await page.getByRole("button", { name: "Register" }).click();

  // Mensaje real del sitio
  await expect(
    page.getByText(/username|taken|exists|failed|invalid/i)
  ).toBeVisible();
});


});
