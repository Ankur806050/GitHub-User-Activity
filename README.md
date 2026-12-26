# GitHub User Activity CLI

A simple command-line interface (CLI) built with Node.js that fetches and displays the recent public GitHub activity of any GitHub user.

This project is part of the [roadmap.sh GitHub User Activity project](https://roadmap.sh/projects/github-user-activity).

## Features

- Fetch recent public activity of any GitHub user.
- Display activities in a human-readable format.
- Supports formatting for:
  - Push Events
  - Create Events
  - Watch Events
- Displays a generic message for unsupported event types.
- Handles invalid usernames and API errors.
- Handles users with no recent public activity.
- Provides a simple command-line interface.

## Technologies Used

- JavaScript
- Node.js
- GitHub REST API
- Fetch API

## Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm

## Installation

**1. Clone the repository**

```bash
git clone https://github.com/Ankur806050/GitHub-User-Activity.git
```

**2. Navigate to the project directory**

```bash
cd GitHub-User-Activity
```

**3. Link the CLI globally**

```bash
npm link
```

This makes the `github-activity` command available globally on your system.

## Usage

Run the following command:

```bash
github-activity <username>
```

Replace `<username>` with the GitHub username whose recent activity you want to view.

**Example:**

```bash
github-activity Ankur806050
```

**Sample Output:**

```text
Pushed code to Ankur806050/SkillSwap (main branch)
Created a branch named main in Ankur806050/Task-Tracker-CLI
Pushed code to Ankur806050/SkillSwap (main branch)
Starred campusx-official/langchain-models
```

## Error Handling

The CLI handles common errors, including:

- Missing GitHub username.
- Invalid GitHub username.
- No recent public activity.
- GitHub API errors.
- Network connection failures.

## API Used

This project uses the GitHub REST API to retrieve public user events.

**Endpoint:**

```text
https://api.github.com/users/{username}/events
```

No GitHub authentication token is required for basic public activity requests. Unauthenticated API rate limits apply.

## Learning Outcomes

Through this project, I practised:

- Building command-line applications using Node.js.
- Working with command-line arguments using `process.argv`.
- Making HTTP requests using the Fetch API.
- Understanding asynchronous JavaScript with `async/await`.
- Working with JSON responses and nested objects.
- Handling errors using `try...catch`.
- Organizing code into reusable functions.
- Creating custom CLI commands using the `bin` property in `package.json` and `npm link`.

## License

This project is open-source and available for learning and educational purposes.
