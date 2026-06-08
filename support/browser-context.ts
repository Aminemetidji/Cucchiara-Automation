import { chromium, firefox, webkit, Browser, BrowserContext, Page } from 'playwright';
import * as dotenv from 'dotenv';

dotenv.config();

export class BrowserManager {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  public page: Page | null = null;

  async launchBrowser(): Promise<void> {
    const browserType = process.env.BROWSER || 'chromium';
    const headless = process.env.HEADLESS !== 'false';
    const slowMo = parseInt(process.env.SLOW_MO || '0');

    switch (browserType) {
      case 'firefox':
        this.browser = await firefox.launch({ headless, slowMo });
        break;
      case 'webkit':
        this.browser = await webkit.launch({ headless, slowMo });
        break;
      case 'chromium':
      default:
        this.browser = await chromium.launch({ headless, slowMo });
    }
  }

  async createContext(): Promise<void> {
    if (!this.browser) {
      throw new Error('Browser not launched. Call launchBrowser() first.');
    }

    this.context = await this.browser.newContext({
      viewport: { width: 1280, height: 720 },
      ignoreHTTPSErrors: true,
    });

    this.page = await this.context.newPage();

    this.page.setDefaultNavigationTimeout(parseInt(process.env.NAVIGATION_TIMEOUT || '30000'));
    this.page.setDefaultTimeout(parseInt(process.env.ACTION_TIMEOUT || '10000'));
  }

  async navigateTo(url: string): Promise<void> {
    if (!this.page) {
      throw new Error('Page not initialized');
    }
    await this.page.goto(url);
  }

  getPage(): Page {
    if (!this.page) {
      throw new Error('Page not initialized');
    }
    return this.page;
  }

  async closeContext(): Promise<void> {
    if (this.context) {
      await this.context.close();
    }
  }

  async closeBrowser(): Promise<void> {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

export const browserManager = new BrowserManager();
