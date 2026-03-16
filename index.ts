import inquirer from "inquirer";
import Interface, { clearScreen } from "./src/entities/Interface";
import User from "./src/entities/User";

console.log("Welcome to the Task Manager!");

const user = User.loadUser();

if (!user) {
	console.log("\nLet's start meeting you. what's your name?");
	inquirer
		.prompt([
			{
				type: "input",
				name: "name",
				message: "Enter your name:",
			},
		])
		.then(async (answers) => {
			const user = new User(undefined, answers.name);
			user.saveUser();
			const int = new Interface(user);
			await int.showMenu();
		});
} else {
	const int = new Interface(user);
	clearScreen();
	int.showMenu();
}
