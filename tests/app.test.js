// tests/app.test.js
const request = require("supertest");
const app = require("../src/app");

describe("StreamHive Catalog API", () => {
  test("GET /health debe responder status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  test("GET /catalog/featured debe devolver items destacados", async () => {
    const res = await request(app).get("/catalog/featured?limit=1");
    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBe(1);
    expect(Array.isArray(res.body.items)).toBe(true);
  });

  test("GET /catalog/search sin q debe devolver 400", async () => {
    const res = await request(app).get("/catalog/search");
    expect(res.statusCode).toBe(400);
  });

  test("GET /catalog/search con q debe devolver resultados", async () => {
    const res = await request(app).get("/catalog/search?q=node");
    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBeGreaterThanOrEqual(0);
    expect(Array.isArray(res.body.items)).toBe(true);
  });
});
