import fs from "fs";
import TaskList from "./TaskList";

/**
 * @class
 * @description Represents a user in the task management application. The User class contains properties for the user's ID, name, and an optional task list. It provides methods for creating a new user, saving the user data to a file, and loading user data from a file. The class uses the `crypto.randomUUID()` method to generate unique IDs for users and their task lists.
 */
export default class User {
	id: string;
	name: string;
	taskList: TaskList | null = null;

	/**
	 * @constructor
	 * @description Initializes a new User instance with the given parameters. The `id` is optional and will be generated if not provided. The `name` is required, and the `taskList` can be initialized with a TaskList instance if provided. If no task list is provided, a new empty TaskList will be created for the user.
	 */
	constructor(id: string | undefined, name: string, taskList?: TaskList) {
		this.id = id ?? crypto.randomUUID();
		this.name = name;
		if (taskList === undefined) {
			this.taskList = new TaskList(crypto.randomUUID(), "", []);
		} else {
			this.taskList = taskList;
		}
	}

	/**
	 * @description Creates a new User instance with a unique ID and the given name. This static method can be used to create
	 * a new user without needing to provide an ID, as it will automatically generate one using the `crypto.randomUUID()` method.
	 */
	createUser(name: string): User {
		return new User(crypto.randomUUID(), name);
	}

	/**
	 * @description Saves the user's data to a JSON file. The method checks if the `data` directory exists and creates it if it doesn't. Then, it writes the user's data to a file named `user.json` in the `data` directory. This allows the application to persist user data across sessions by saving it to the filesystem.
	 */
	saveUser() {
		const filePath = `./data/user.json`;
		if (!fs.existsSync(filePath)) {
			fs.mkdirSync("./data", { recursive: true });
		}
		fs.writeFileSync(filePath, JSON.stringify(this));
	}

	/**
	 * @description Loads user data from a JSON file and returns a User instance. The method reads the data from the `user.json` file in the `data` directory, parses it, and creates a new User instance with the loaded data. If the file is empty or if there is an error during reading or parsing, the method returns `undefined`. This allows the application to retrieve previously saved user data when it starts up.
	 */
	static loadUser(): User | undefined {
		try {
			const data = fs.readFileSync(`./data/user.json`, "utf-8");
			if (data.trim() === "") {
				return undefined;
			}
			const userData = JSON.parse(data);
			const user = new User(
				userData.id,
				userData.name,
				new TaskList(
					userData.taskList.id,
					userData.taskList.title,
					userData.taskList.list,
				),
			);
			return user;
		} catch (error) {
			return undefined;
		}
	}
}
