const packageJson = require("../package.json");

describe("Server package configuration", () => {
  it("should define a start script", () => {
    expect(packageJson.scripts.start).toBe("node index.js");
  });

  it("should use Jest for tests", () => {
    expect(packageJson.scripts.test).toBe("jest --runInBand");
  });
});
