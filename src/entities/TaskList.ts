import Task from "./Task";

/**
 * @class
 * @description The TaskList class represents a collection of tasks. It has properties for an ID, title, and a list of tasks. The class provides methods to add new tasks, retrieve the list of tasks, and generate a string representation of the tasks.
 */
export default class TaskList {
	id: string;
	title: string;
	list: Task[] = [];

	/**
	 * @constructor
	 * @description Initializes a new TaskList instance with the given parameters. The `id` is optional and will be generated if not provided. The `title` is required, and the `list` can be initialized with an array of Task objects if provided.
	 */
	constructor(id: string | undefined, title: string, List?: Task[]) {
		this.id = id !== undefined ? id : this.generateId();
		this.title = title;
		if (List !== undefined) {
			this.list = List.map(
				(task) =>
					new Task(
						task.id,
						task.title,
						task.started,
						task.startedAt ? new Date(task.startedAt) : null,
						task.done,
						task.doneAt ? new Date(task.doneAt) : null,
						[],
					),
			);
		}
	}
	/**
	 * Adds a new task to the task list with the given title. The method generates a unique ID for the new task and creates a new Task instance, which is then added to the list of tasks.
	 * This method allows users to easily add new tasks to their task list by providing a title, and the application will handle the creation and management of the task's properties.
	 */
	addNewTask(title: string) {
		this.list.push(new Task(this.generateId(), title));
	}

	/**
	 * Returns the list of tasks in the task list. This method provides access to the array of Task objects, allowing other parts of the
	 * application to retrieve and manipulate the tasks as needed. This method can be used to display the tasks to the user, check their status,
	 * or perform operations such as marking them as done or deleting them.
	 */
	getTasks(): Task[] {
		return this.list;
	}

	/**
	 * Generates a string representation of the tasks in the task list. If there are no tasks, it returns a message indicating that there are
	 * no tasks yet. Otherwise, it maps over the list of tasks and calls the `getString` method on each task to create a formatted string for each task,
	 * which are then joined together with newline characters.
	 */
	getTasksString(): string {
		if (this.list.length === 0) {
			return "No tasks yet.";
		}
		return this.list.map((task) => `${task.getString()}`).join("\n");
	}

	/**
	 * Generates a unique ID using the `crypto.randomUUID()` method.
	 */
	generateId(): string {
		return crypto.randomUUID();
	}
}
