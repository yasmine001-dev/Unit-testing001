const request = require("request");

describe("API Test", () => {
  let server;

  beforeAll(() => {
    server = require("../app"); 
  });

  afterAll(() => {
    server.close(); 
  });

  function reqPromise(url) {
    return new Promise((resolve, reject) => {
      request.get(url, (err, res, body) => {
        if (err) reject(err);
        else resolve({ res, body });
      });
    });
  }

  it("status 200", async () => {
    const { res } = await reqPromise("http://localhost:3000/");
    expect(res.statusCode).toEqual(200);
  });
});