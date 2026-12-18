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

describe("Github page tests", () => {
  beforeEach(async () => {
    await openPage("https://github.com/team");
  });

  afterEach(async () => {
    await closePage();
  });

  test("The page title contains Teams", async () => {
    expect(await page.title()).toContain("teams");
  }, 60000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", (link) => link.getAttribute("href"));
    expect(actual).toEqual("#start-of-content");
  }, 60000);

  test("The page contains Sign in link", async () => {
    const actual = await page.$$eval("a", (links) =>
      links.some((link) => link.textContent.trim() === "Sign in"),
    );
    expect(actual).toBe(true);
  }, 60000);
});

describe("Github Features page tests", () => {
  beforeEach(async () => {
    await openPage("https://github.com/features");
  });

  afterEach(async () => {
    await closePage();
  });

  test("Features page has a heading", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );
    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});

describe("Github Home page tests", () => {
  beforeEach(async () => {
    await openPage("https://github.com/");
  });

  afterEach(async () => {
    await closePage();
  });

  test("Home page has a heading", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );
    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});

describe("Github Pricing page tests", () => {
  beforeEach(async () => {
    await openPage("https://github.com/pricing");
  });

  afterEach(async () => {
    await closePage();
  });

  test("Pricing page has a heading", async () => {
    const heading = await page.$eval("h1", (element) =>
      element.textContent.trim(),
    );
    expect(heading.length).toBeGreaterThan(0);
  }, 60000);
});
