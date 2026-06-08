import { Page, expect } from '@playwright/test';

export class CustomAssertions {
  static async elementExists(page: Page, selector: string): Promise<void> {
    const count = await page.locator(selector).count();
    expect(count).toBeGreaterThan(0);
  }

  static async elementNotExists(page: Page, selector: string): Promise<void> {
    const count = await page.locator(selector).count();
    expect(count).toBe(0);
  }

  static async textContains(page: Page, selector: string, text: string): Promise<void> {
    await expect(page.locator(selector)).toContainText(text);
  }

  static async textNotContains(page: Page, selector: string, text: string): Promise<void> {
    const content = await page.locator(selector).textContent() || '';
    expect(content).not.toContain(text);
  }

  static async urlMatches(page: Page, pattern: string | RegExp): Promise<void> {
    if (typeof pattern === 'string') {
      expect(page.url()).toContain(pattern);
    } else {
      expect(page.url()).toMatch(pattern);
    }
  }

  static async isDisabled(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeDisabled();
  }

  static async isEnabled(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeEnabled();
  }

  static async elementHasClass(page: Page, selector: string, className: string): Promise<void> {
    await expect(page.locator(selector)).toHaveClass(new RegExp(className));
  }

  static async elementHasAttribute(
    page: Page,
    selector: string,
    attribute: string,
    value?: string
  ): Promise<void> {
    if (value) {
      await expect(page.locator(selector)).toHaveAttribute(attribute, value);
    } else {
      await expect(page.locator(selector)).toHaveAttribute(attribute, /.*/)
    }
  }

  static async elementIsVisible(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeVisible();
  }

  static async elementIsHidden(page: Page, selector: string): Promise<void> {
    await expect(page.locator(selector)).toBeHidden();
  }
}
