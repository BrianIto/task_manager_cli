import chalk from "chalk";

/**
 * Represents a task with a title, status, timestamps, and subtasks.
 * Each task has a unique ID, a title, and can be marked as started or done. It also keeps track of when it was started and completed.
 * Tasks can have subtasks, which are also instances of the Task class. The class provides methods to mark tasks as done or started, add subtasks, and generate a string representation of the task with its status and timestamps.
 */
export default class Task {
	id: string;
	title: string;
	started: boolean = false;
	startedAt: Date | null = null;
	done: boolean = false;
	doneAt: Date | null = null;
	subtasks: Task[] = [];

	/**
	 * @constructor
	 * @description Initializes a new Task instance with the given parameters. The `id` and `title` are required, while the other parameters have default values or are optional.
	 */
	constructor(
		id: string,
		title: string,
		started: boolean = false,
		startedAt: Date | null = null,
		done?: boolean,
		doneAt?: Date | null,
		subtasks?: Task[],
	) {
		this.id = id;
		this.title = title;
		this.started = started;
		this.startedAt = startedAt;
		if (done !== undefined) {
			this.done = done;
		}
		if (doneAt !== undefined) {
			this.doneAt = doneAt;
		}
		if (subtasks !== undefined) {
			this.subtasks = subtasks;
		}
	}

	/**
	 * Marks the task as done by setting the `done` property to true and recording the current date and time in the `doneAt` property.
	 * This method can be called when the user completes a task, allowing the application to track when tasks are finished.
	 */
	markAsDone() {
		this.done = true;
		this.doneAt = new Date();
	}
	/**
	 * Marks the task as undone by setting the `done` property to false and clearing the `doneAt` timestamp.
	 * This method can be used if a user wants to reopen a task that was previously marked as completed, allowing them to work on it again.
	 */
	markAsUndone() {
		this.done = false;
		this.doneAt = null;
	}

	/**
	 * Marks the task as started by setting the `started` property to true and recording the current date and time in the `startedAt` property.
	 * This method can be called when a user begins working on a task, allowing the application to track when tasks are initiated.
	 */
	markAsStarted() {
		this.started = true;
		this.startedAt = new Date();
	}

	/**
	 * Marks the task as unstarted by setting the `started` property to false and clearing the `startedAt` timestamp.
	 */
	markAsUnstarted() {
		this.started = false;
		this.startedAt = null;
	}

	/**
	 * Adds a new subtask to the current task by creating a new Task instance with a unique ID and the provided title, and then pushing it to the `subtasks` array.
	 */
	addNewSubtask(title: string) {
		this.subtasks.push(new Task(crypto.randomUUID(), title));
	}

	/**
	 * Generates a string representation of the task, including its status (started or done), title, and timestamps for when it was started and completed.
	 * The status is visually represented using colored symbols (yellow for started and green for done) to enhance readability in the console output.
	 */
	getString() {
		const status = [
			this.started && !this.done ? chalk.yellow("/") : " ",
			this.done ? chalk.green("✓") : " ",
		].join(" ");

		const startedAtStr = this.startedAt
			? `(started at ${this.startedAt.toLocaleString()})`
			: "";

		const doneAtStr = this.doneAt
			? `(done at ${this.doneAt.toLocaleString()})`
			: "";

		let elapsedStr = "";
		if (this.started && this.done && this.startedAt && this.doneAt) {
			const elapsedMs = this.doneAt.getTime() - this.startedAt.getTime();
			const elapsedSec = Math.round(elapsedMs / 1000);
			elapsedStr = `(time elapsed ${elapsedSec}s)`;
		}

		return `- ${status} ${this.title} ${startedAtStr} ${doneAtStr} ${elapsedStr}`
			.replace(/\s+/g, " ")
			.trim();
	}
}
