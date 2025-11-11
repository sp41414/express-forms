class UsersStorage {
	constructor() {
		this.storage = {};
		this.id = 0;
	}

	addUser({ firstName, lastName, email, age, bio }) {
		const id = this.id;
		this.storage[id] = { id, firstName, lastName, email, age, bio };
		this.id++;
	}

	getUsers() {
		return Object.values(this.storage);
	}

	getUser(id) {
		return this.storage[id];
	}

	searchUser(name) {
		const searchTerm = name.toLowerCase();
		return Object.values(this.storage).filter(user => {
			const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
			return user.firstName.toLowerCase().includes(searchTerm) ||
				user.lastName.toLowerCase().includes(searchTerm) ||
				fullName.includes(searchTerm);
		});
	}

	updateUser(id, { firstName, lastName, email, age, bio }) {
		this.storage[id] = { id, firstName, lastName, email, age, bio };
	}

	deleteUser(id) {
		delete this.storage[id];
	}
}

module.exports = new UsersStorage();
