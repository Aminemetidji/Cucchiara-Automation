import { Before, After, BeforeAll, AfterAll } from '@cucumber/cucumber';
import { browserManager } from './browser-context';
import * as fs from 'fs';
import * as path from 'path';

BeforeAll(async function () {
  await browserManager.launchBrowser();
});

Before(async function (scenario) {
  await browserManager.createContext();
  this.page = browserManager.getPage();
  this.baseUrl = process.env.BASE_URL || 'http://localhost:8080';
  this.scenario = scenario;
});

After(async function (scenario) {
  if (scenario.result?.status === 'FAILED') {
    const screenshotPath = path.join('reports/screenshots', `${scenario.pickle.name}.png`);
    
    if (!fs.existsSync(path.dirname(screenshotPath))) {
      fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
    }

    if (process.env.SCREENSHOT_ON_FAILURE === 'true') {
      await this.page.screenshot({ path: screenshotPath });
      console.log(`Screenshot saved to ${screenshotPath}`);
    }
  }

  await browserManager.closeContext();
});

AfterAll(async function () {
  await browserManager.closeBrowser();
});
