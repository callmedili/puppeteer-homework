let page;

async function openPage(url) {
  page = await browser.newPage();
  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 60000,
  });
}

async function closePage() {
  if (page && !page.isClosed()) {
    await page.close();
  }
}

function setupPage(url) {
  beforeEach(async () => {
    await openPage(url);
  }, 60000);

  afterEach(async () => {
    await closePage();
  }, 60000);
}

describe("Github page tests", () => {
  setupPage("https://github.com/team");

  test("The h1 header content", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));

    expect(actual).toEqual("#start-of-content");
  }, 60000);

  test("The page contains Sign up for free button", async () => {
    const actual = await page.$$eval("a, button", (elements) =>
      elements.some((element) =>
        element.textContent.trim().includes("Sign up for free"),
      ),
    );

    expect(actual).toBe(true);
  }, 60000);
});

describe("Github Features page tests", () => {
  setupPage("https://github.com/features");

  test("Features page has a heading", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});

describe("Github Home page tests", () => {
  setupPage("https://github.com/");

  test("Home page has a heading", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});

describe("Github Pricing page tests", () => {
  setupPage("https://github.com/pricing");

  test("Pricing page has a heading", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );

    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});
