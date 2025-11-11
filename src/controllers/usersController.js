const { body, validationResult, matchedData } = require('express-validator')
const usersStorage = require('../storages/usersStorage')

const alphaErr = "must only contain letters"
const lengthErr = "must be between 1 and 10 characters"
const emailErr = "must be a valid email, e.g. example@gmail.com"
const ageErr = "must be a valid number between 18 and 120"
const bioErr = "must be between 1 and 200 characters"
const bioAlphaErr = "must only contain: letters, numbers, spaces"
const searchLengthErr = "must be between 1 and 20 characters"

const validateUser = [
	body("firstName").trim()
		.isAlpha().withMessage(`First name ${alphaErr}`)
		.isLength({ min: 1, max: 10 }).withMessage(`First name ${lengthErr}`),
	body("lastName").trim()
		.isAlpha().withMessage(`Last name ${alphaErr}`)
		.isLength({ min: 1, max: 10 }).withMessage(`Last name ${lengthErr}`),
	body("email").trim()
		.isEmail().withMessage(`Email ${emailErr}`),
	body("age").optional().trim()
		.if(body('age').notEmpty())
		.isInt({ min: 18, max: 120 }).withMessage(`Age ${ageErr}`),
	body("bio").optional().trim()
		.if(body('bio').notEmpty())
		.isLength({ min: 1, max: 200 }).withMessage(`Bio ${bioErr}`)
		.matches(/^[a-zA-Z0-9 \n]*$/).withMessage(`Bio ${bioAlphaErr}`)
		.escape(),
	body("search").optional().trim()
		.if(body('search').notEmpty())
		.isLength({ min: 1, max: 20 }).withMessage(`Search ${searchLengthErr}`)
		.escape()
]

exports.usersListGet = (_, res) => {
	res.render("index", { title: "User List", users: usersStorage.getUsers() })
}

exports.usersCreateGet = (_, res) => {
	res.render("createUser", { title: "Create user" })
}

exports.usersCreatePost = [validateUser, (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).render("createUser", { title: "Create user", errors: errors.array() })
	}
	const { firstName, lastName, email, age, bio } = matchedData(req);
	usersStorage.addUser({ firstName, lastName, email, age, bio })
	res.redirect("/")
}];

exports.usersUpdateGet = (req, res) => {
	const user = usersStorage.getUser(req.params.id)
	res.render("updateUser", { title: "Update user", user: user })
}

exports.usersUpdatePost = [validateUser, (req, res) => {
	const user = usersStorage.getUser(req.params.id);
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		return res.status(400).render("updateUser", { title: "Update user", user: user, errors: errors.array() })
	}
	const { firstName, lastName, email, age, bio } = matchedData(req);
	usersStorage.updateUser(req.params.id, { firstName, lastName, email, age, bio })
	res.redirect("/")
}]

exports.usersDeletePost = (req, res) => {
	usersStorage.deleteUser(req.params.id);
	res.redirect("/");
}

exports.usersSearchGet = (req, res) => {
	const errors = validationResult(req);
	if (!errors.isEmpty()) {
		res.status(400).render("index", { title: "User List", users: usersStorage.getUsers(), errors: errors.array() })
	}
	const user = req.query.search;
	const results = usersStorage.searchUser(user)
	res.render('searchUser', { title: "Search results", users: results, query: user })
}
