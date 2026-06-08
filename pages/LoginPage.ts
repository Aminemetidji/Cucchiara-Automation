import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Selectores comunes en páginas de login Flutter Web
  readonly pageTitle = 'text=Consultas Online';
  readonly emailInput = 'input[type="email"]';
  readonly passwordInput = 'input[type="password"]';
  readonly emailField = 'input[placeholder*="email"], input[placeholder*="Email"], input[placeholder*="usuario"], input[type="email"]';
  readonly passwordField = 'input[placeholder*="password"], input[placeholder*="Password"], input[placeholder*="contraseña"], input[type="password"]';
  readonly loginButton = 'button:has-text("Login"), button:has-text("Ingresar"), button:has-text("Entrar"), button:has-text("Iniciar sesión")';
  readonly forgotPasswordLink = 'a:has-text("Olvidé"), a:has-text("Recuperar"), text=/Olvidé/i';
  readonly signUpLink = 'a:has-text("Registr"), a:has-text("Crear"), text=/Registr/i';
  readonly rememberMeCheckbox = 'input[type="checkbox"]';
  readonly errorMessage = '[role="alert"], .error, .alert-error, text=/Error/, text=/invalido/i';
  readonly loadingIndicator = '[role="progressbar"], .loader, .spinner';

  constructor(page: Page) {
    super(page);
  }

  async navigateToLogin(): Promise<void> {
    await this.goto('https://dev.consultasonline.cucchiara.com.ar/login');
  }

  async enterEmail(email: string): Promise<void> {
    // Intenta primero con email input específico
    let filled = false;
    try {
      const emailInput = this.page.locator(this.emailInput);
      if (await emailInput.isVisible()) {
        await emailInput.fill(email);
        filled = true;
      }
    } catch (e) {
      // Continuar
    }

    // Si no funcionó, intenta con el field placeholder
    if (!filled) {
      await this.fill(this.emailField, email);
    }
  }

  async enterPassword(password: string): Promise<void> {
    // Intenta primero con password input específico
    let filled = false;
    try {
      const passwordInput = this.page.locator(this.passwordInput);
      if (await passwordInput.isVisible()) {
        await passwordInput.fill(password);
        filled = true;
      }
    } catch (e) {
      // Continuar
    }

    // Si no funcionó, intenta con el field placeholder
    if (!filled) {
      await this.fill(this.passwordField, password);
    }
  }

  async clickLoginButton(): Promise<void> {
    await this.click(this.loginButton);
  }

  async clickForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  async clickSignUp(): Promise<void> {
    await this.click(this.signUpLink);
  }

  async isLoginButtonEnabled(): Promise<boolean> {
    return await this.isEnabled(this.loginButton);
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return await this.isVisible(this.loginButton);
  }

  async isEmailFieldVisible(): Promise<boolean> {
    try {
      return await this.isVisible(this.emailInput) || await this.isVisible(this.emailField);
    } catch {
      return false;
    }
  }

  async isPasswordFieldVisible(): Promise<boolean> {
    try {
      return await this.isVisible(this.passwordInput) || await this.isVisible(this.passwordField);
    } catch {
      return false;
    }
  }

  async getErrorMessage(): Promise<string> {
    try {
      return await this.getText(this.errorMessage);
    } catch {
      return '';
    }
  }

  async isErrorMessageVisible(): Promise<boolean> {
    try {
      return await this.isVisible(this.errorMessage);
    } catch {
      return false;
    }
  }

  async getPageTitle(): Promise<string> {
    try {
      return await this.getText(this.pageTitle);
    } catch {
      return '';
    }
  }

  async isLoading(): Promise<boolean> {
    try {
      return await this.isVisible(this.loadingIndicator);
    } catch {
      return false;
    }
  }

  async waitForPageLoad(): Promise<void> {
    await this.waitForElement(this.loginButton);
  }
}
