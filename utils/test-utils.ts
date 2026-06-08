import { Page } from '@playwright/test';

export class TestUtils {
  static async waitForNavigation(page: Page, action: () => Promise<void>): Promise<void> {
    await Promise.all([page.waitForNavigation(), action()]);
  }

  static async getLocalStorage(page: Page, key: string): Promise<string | null> {
    return await page.evaluate((k) => localStorage.getItem(k), key);
  }

  static async setLocalStorage(page: Page, key: string, value: string): Promise<void> {
    await page.evaluate(
      ({ k, v }) => localStorage.setItem(k, v),
      { k: key, v: value }
    );
  }

  static async clearLocalStorage(page: Page): Promise<void> {
    await page.evaluate(() => localStorage.clear());
  }

  static async getSessionStorage(page: Page, key: string): Promise<string | null> {
    return await page.evaluate((k) => sessionStorage.getItem(k), key);
  }

  static async waitForElement(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await page.locator(selector).waitFor({ timeout });
  }

  static async retryAction(
    action: () => Promise<void>,
    maxAttempts: number = 3,
    delay: number = 1000
  ): Promise<void> {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await action();
        return;
      } catch (error) {
        if (attempt === maxAttempts) {
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
}
