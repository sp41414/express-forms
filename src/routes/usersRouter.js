const { Router } = require('express')
const usersController = require('../controllers/usersController')
const usersRouter = Router();

// create and get
usersRouter.get("/", usersController.usersListGet)
usersRouter.get("/create", usersController.usersCreateGet)
usersRouter.post("/create", usersController.usersCreatePost)
// update
usersRouter.get("/:id/update", usersController.usersUpdateGet)
usersRouter.post("/:id/update", usersController.usersUpdatePost)
// delete
usersRouter.post("/:id/delete", usersController.usersDeletePost);
// search
usersRouter.get("/search", usersController.usersSearchGet)

module.exports = usersRouter
