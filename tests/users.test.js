
import { test, before, after, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import AppDataSource from "./test-data-source.js";
import createApp from "../src/app.js";

let app;
const testEmail = "integrationtest@gmail.com";

before(async () => {
    await AppDataSource.initialize();
    app = createApp(AppDataSource);
});

beforeEach(async () => {
    await AppDataSource.getRepository("User").delete({
        email: testEmail
    });
});

test("POST /users should save a user in the database", async () => {

    const response = await request(app)
        .post("/users")
        .send({
            name: "Integration Test",
            email: testEmail,
            age: 22
        });

    assert.equal(response.status, 201);

    const savedUser = await AppDataSource
        .getRepository("User")
        .findOneBy({ email: testEmail });

    assert.ok(savedUser);
    assert.equal(savedUser.name, "Integration Test");
    assert.equal(savedUser.email, testEmail);
    assert.equal(savedUser.age, 22);
});

afterEach(async () => {
    await AppDataSource.getRepository("User").delete({
        email: testEmail
    });
});
after(async () => {
    if (AppDataSource.isInitialized) {
        await AppDataSource.destroy();
    }
});
