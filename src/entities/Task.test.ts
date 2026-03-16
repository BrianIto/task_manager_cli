import Task from "./Task";

describe("Task", () => {
	it("should initialize with default values", () => {
		const task = new Task("1", "Test Task");
		expect(task.id).toBe("1");
		expect(task.title).toBe("Test Task");
		expect(task.started).toBe(false);
		expect(task.startedAt).toBeNull();
		expect(task.done).toBe(false);
		expect(task.doneAt).toBeNull();
		expect(task.subtasks).toEqual([]);
	});

	it("should mark as started and unstarted", () => {
		const task = new Task("2", "Start Task");
		task.markAsStarted();
		expect(task.started).toBe(true);
		expect(task.startedAt).toBeInstanceOf(Date);

		task.markAsUnstarted();
		expect(task.started).toBe(false);
		expect(task.startedAt).toBeNull();
	});

	it("should mark as done and undone", () => {
		const task = new Task("3", "Done Task");
		task.markAsDone();
		expect(task.done).toBe(true);
		expect(task.doneAt).toBeInstanceOf(Date);

		task.markAsUndone();
		expect(task.done).toBe(false);
		expect(task.doneAt).toBeNull();
	});

	it("should add new subtask", () => {
		const task = new Task("4", "Parent Task");
		task.addNewSubtask("Subtask 1");
		expect(task.subtasks.length).toBe(1);
		expect(task.subtasks[0]?.title).toBe("Subtask 1");
	});

	it("should return formatted string", () => {
		const task = new Task("5", "String Task");
		expect(typeof task.getString()).toBe("string");
	});
});
