import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import app from "./app.js";
import User from "./models/userModel.js";

let mongo, server, baseUrl;

before(async () => {
  mongo = await MongoMemoryServer.create();
  Object.assign(process.env, {
    MONGO_URI: mongo.getUri(),
    JWT_SECRET: "integration-test-secret",
    ADMIN_USERNAME: "admin",
    ADMIN_PASSWORD: "strong-admin-password",
  });
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  server?.close();
  await mongoose.disconnect();
  await mongo?.stop();
});

const call = (method, path, { body, cookie } = {}) =>
  fetch(baseUrl + path, {
    method,
    headers: { "content-type": "application/json", ...(cookie && { cookie }) },
    body: body && JSON.stringify(body),
  });

async function login(username, password) {
  const res = await call("POST", "/auth/login", { body: { username, password } });
  assert.equal(res.status, 200);
  return res.headers.get("set-cookie").split(";")[0];
}

test("everyone reads, only the admin writes", async () => {
  const post = { title: "פוסט ראשון", description: "תוכן", image: "" };

  // Visitors
  assert.equal((await call("GET", "/blogs")).status, 200);
  assert.deepEqual(await (await call("GET", "/auth/me")).json(), { user: null });
  assert.equal((await call("POST", "/blogs", { body: post })).status, 401);
  const credentials = { username: "alice", password: "alice-password" };
  const register = await call("POST", "/auth/register", { body: credentials });
  assert.equal(register.status, 404);
  const wrongPassword = await call("POST", "/auth/login", {
    body: { username: "admin", password: "wrong-password" },
  });
  assert.equal(wrongPassword.status, 401);

  // Admin
  const admin = await login("admin", "strong-admin-password");
  const created = await call("POST", "/blogs", { body: post, cookie: admin });
  assert.equal(created.status, 201);
  const path = `/blogs/${(await created.json()).blog._id}`;
  const invalid = await call("POST", "/blogs", {
    body: { title: " ", description: "" },
    cookie: admin,
  });
  assert.equal(invalid.status, 400);

  // A signed-in account that is not an admin
  await User.create({
    username: "bob",
    passwordHash: await bcrypt.hash("bob-password", 4),
  });
  const bob = await login("bob", "bob-password");
  const edit = { ...post, title: "עודכן" };
  assert.equal((await call("POST", "/blogs", { body: post, cookie: bob })).status, 403);
  assert.equal((await call("PUT", path, { body: edit, cookie: bob })).status, 403);
  assert.equal((await call("DELETE", path, { cookie: bob })).status, 403);
  assert.equal((await call("DELETE", "/blogs", { cookie: bob })).status, 403);

  assert.equal((await call("PUT", path, { body: edit, cookie: admin })).status, 200);
  assert.equal((await (await call("GET", path)).json()).title, "עודכן");
  assert.equal((await call("DELETE", path, { cookie: admin })).status, 200);
  assert.equal((await call("GET", path)).status, 404);
  assert.equal((await call("GET", "/blogs/not-an-id")).status, 404);
});
