# Playwright Automation - TodoMVC

Automated end-to-end tests for the [TodoMVC](https://todomvc.com/examples/react/dist/) web application using **Playwright**, **TypeScript**, and the **Page Object Model (POM)** pattern.

## Project Structure
- `pages/TodoPage.ts`: Contains page locators and actions.
- `tests/todo.spec.ts`: Contains the test steps and assertions.

## What the Test Covers
1. Opening the TodoMVC website.
2. Adding 4 new tasks (`marketing`, `laundry`, `studying`, `shopping`).
3. Marking 2 tasks as completed and checking the remaining items count.
4. Switching between `Completed`, `Active`, and `All` filter tabs.
5. Clearing completed tasks and verifying only active tasks remain.

## How to Run This Project

1. **Prerequisites:** Make sure [Node.js](https://nodejs.org/) is installed on your computer.
2. **Download the project:** Clone this repository or download it as a ZIP file and extract it.
3. **Open in VS Code:** Open the project folder in **Visual Studio Code**.
4. **Install dependencies:** Open the terminal in VS Code and run:
   ```bash
   npm install
   npx playwright install
   Run the tests:

Run with visible browser (Headed):

Bash
npx playwright test --headed
