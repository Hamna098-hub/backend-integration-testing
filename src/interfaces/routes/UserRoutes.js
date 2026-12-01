import { Router } from "express";

export function createUserRoutes(UserController) {
    const router = Router();

    router.post("/users", UserController.create);
    router.get("/users", UserController.getAll);
    router.put("/users/:id/status", UserController.updateStatus);

    return router;
}