import inquirer from "inquirer";
import type User from "./User";

type ActionTypes = "view" | "add" | "delete" | "start" | "finish";

export function clearScreen() {
	process.stdout.write("\x1b[2J\x1b[H");
}

/**
 * Class responsible for handling user interactions and displaying the menu.
 * It provides methods to add tasks, show tasks, delete tasks, start tasks, and finish tasks.
 * It uses the `inquirer` library to prompt the user for input and display options.
 */
export default class Interface {
	user: User;

	/**
	 * @constructor
	 * @description Initializes the Interface with a User instance.
	 */
	constructor(user: User) {
		this.user = user;
	}

	/**
	 * @description Prompts the user to enter a task title and adds it to the user's task list.
	 * After adding the task, it saves the user's data.
	 */
	async addTask() {
		const taskAnswer = await inquirer.prompt([
			{
				type: "input",
				name: "taskTitle",
				message: "Enter the title of the task:",
			},
		]);
		this.user.taskList?.addNewTask(taskAnswer.taskTitle);
		console.log(`Task "${taskAnswer.taskTitle}" added to your list!`);
		this.user.saveUser();
		clearScreen();
	}

	/**
	 * @description Displays the user's tasks. If there are no tasks, it prompts the user to add one.
	 * If tasks are present, it lists them with their details.
	 * After showing the tasks, it returns to the main menu.
	 * If the user chooses to add a task when there are no tasks, it calls the `addTask` method.
	 */
	async showTasks() {
		if (this.user.taskList?.list.length === 0) {
			console.log("You have no tasks yet. Want to add one?");
			const addTaskAnswer = await inquirer.prompt([
				{
					type: "confirm",
					name: "addTask",
					message: "Do you want to add a task?",
					default: true,
				},
			]);
			if (addTaskAnswer.addTask) {
				await this.addTask();
			}
		} else {
			clearScreen();
			console.log("Here are your tasks:");
			this.user.taskList?.list.forEach((task) => {
				console.log(task.getString());
			});
		}
	}

	/**
	 * @description Displays the main menu to the user, allowing them to choose an action (view tasks, add a task, delete a task, start a task, finish a task, or exit).
	 * Based on the user's choice, it calls the corresponding method to perform the action.
	 * After performing the action, it shows the menu again until the user chooses to exit.
	 * If the user chooses to exit, it displays a goodbye message and ends the interaction.
	 */
	async showMenu() {
		console.log(`Hello, ${this.user.name}! Let's manage your tasks.`);
		const actionAnswer = await inquirer.prompt([
			{
				type: "select",
				name: "action",
				message: "What would you like to do?",
				choices: [
					{ name: "View tasks", value: "view" },
					{ name: "Add a task", value: "add" },
					{
						name: "Delete a task",
						value: "delete",
					},
					{
						name: "Start a task",
						value: "start",
					},
					{
						name: "Finish a task",
						value: "finish",
					},
					{ name: "Exit", value: "exit" },
				],
			},
		]);
		if (actionAnswer.action === "exit") {
			console.log("Goodbye!");
			return;
		}
		const fnMap: Record<ActionTypes, () => Promise<void>> = {
			view: this.showTasks.bind(this),
			add: this.addTask.bind(this),
			delete: this.deleteTask.bind(this),
			start: this.startTask.bind(this),
			finish: this.finishTask.bind(this),
		};
		await fnMap[actionAnswer.action as ActionTypes]();
		await this.showMenu();
	}

	/**
	 * @description Helper method to get all tasks in a format suitable for displaying as options in a prompt.
	 * It maps the user's task list to an array of objects with `name` and `value` properties, where `name` is the task title and `value` is the task ID.
	 * If the user has no tasks, it returns an empty array
	 */
	getAllTasksForOptions() {
		return (
			this.user.taskList?.list.map((task) => ({
				name: task.title,
				value: task.id,
			})) ?? []
		);
	}

	/**
	 * @description Prompts the user to select a task to delete from their task list. After the user selects a task, it removes that task from the list and saves the user's data.
	 * If the user has no tasks, it will not display any options to delete.
	 * After deleting the task, it displays a confirmation message to the user.
	 * If an error occurs during the deletion process, it logs the error to the console.
	 * If the user selects a task to delete, it filters the user's task list to remove the selected task and then saves the updated user data.
	 * If the user has no tasks, it will not display any options to delete and will simply return to the main menu.
	 * If the user successfully deletes a task, it will display a confirmation message and then return to the main menu.
	 */
	async deleteTask() {
		const deleteAnswer = await inquirer.prompt([
			{
				type: "select",
				name: "taskId",
				message: "Select a task to delete:",
				choices: this.getAllTasksForOptions(),
			},
		]);
		const taskId = deleteAnswer.taskId;
		this.user.taskList!.list = this.user.taskList!.list.filter(
			(task) => task.id !== taskId,
		);
		clearScreen();
		console.log("Task deleted!");
		this.user.saveUser();
	}

	/**
	 * @description Prompts the user to select a task to start from their task list. After the user selects a task, it marks that task as started and saves the user's data.
	 * If the user has no tasks, it will not display any options to start.
	 * After starting the task, it displays a confirmation message to the user.
	 */
	async startTask() {
		try {
			const startAnswer = await inquirer.prompt([
				{
					type: "select",
					name: "taskId",
					message: "Select a task to start:",
					choices: this.getAllTasksForOptions(),
				},
			]);
			const taskId = startAnswer.taskId;
			const task = this.user.taskList!.list.find((t) => t.id === taskId);
			clearScreen();
			if (task) {
				task.markAsStarted();
				console.log(`Task "${task.title}" started!`);
				this.user.saveUser();
			}
		} catch (e) {
			console.error("Error starting task:", e);
		}
	}

	/**
	 * @description Prompts the user to select a task to finish from their task list. After the user selects a task, it marks that task as done and saves the user's data.
	 * If the user has no tasks, it will not display any options to finish.
	 * After finishing the task, it displays a confirmation message to the user.
	 */
	async finishTask() {
		const finishAnswer = await inquirer.prompt([
			{
				type: "select",
				name: "taskId",
				message: "Select a task to finish:",
				choices: this.getAllTasksForOptions(),
			},
		]);
		const taskId = finishAnswer.taskId;
		clearScreen();
		const task = this.user.taskList!.list.find((t) => t.id === taskId);
		if (task) {
			task.markAsDone();
			console.log(`Task "${task.title}" marked as done!`);
			this.user.saveUser();
		}
	}
}
