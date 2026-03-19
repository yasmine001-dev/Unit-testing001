//task1
const fetch = require("node-fetch");
const { expect } = require("chai");
const http = require("http");

describe("Fetch Test", function () {
  let server;
  let baseUrl;

  before(async function () {
    server = http.createServer((req, res) => {
      if (req.url === "/posts") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify([{ id: 1, title: "Post 1" }]));
        return;
      }

      if (req.url === "/users") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify([{ id: 1, name: "User 1" }]));
        return;
      }

      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Not found" }));
    });

    await new Promise((resolve) => {
      server.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://localhost:${port}`;
        resolve();
      });
    });
  });

  after(async function () {
    if (!server) return;
    await new Promise((resolve) => server.close(resolve));
  });

  it("should return posts array", async function () {
    const res = await fetch(`${baseUrl}/posts`);

    expect(res.status).to.equal(200);

    const data = await res.json();

    expect(data).to.be.an("array");
    expect(data.length).to.be.greaterThan(0);
  });

  //task3
  it("should return users array", async function () {
    const res = await fetch(`${baseUrl}/users`);

    expect(res.status).to.equal(200);

    const data = await res.json();

    expect(data).to.be.an("array");
    expect(data.length).to.be.greaterThan(0);
  });
});
//npx mocha
