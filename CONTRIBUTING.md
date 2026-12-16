# Contributing to Paideia

First off, thank you for considering contributing to Paideia!

Paideia is an open-source backend project built with Node.js and Express.js. We welcome contributions from developers of all experience levels who are interested in improving the project, fixing bugs, adding features, improving documentation, and strengthening its security and reliability.

Every contribution, whether big or small, is appreciated.

## Table of Contents

- [Getting Started](#getting-started)
- [Development Requirements](#development-requirements)
- [Setting Up the Project](#setting-up-the-project)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)
- [Coding Standards](#coding-standards)
- [Database and Migrations](#database-and-migrations)
- [Testing](#testing)
- [Security Guidelines](#security-guidelines)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Community Guidelines](#community-guidelines)

## Getting Started

Before contributing, please:

1. Check the existing issues to see whether the problem or feature has already been reported.
2. Read the project documentation.
3. Review our [Code of Conduct](CODE_OF_CONDUCT.md).
4. If you plan to introduce a significant change, open an issue first to discuss the proposed implementation.

We encourage contributors to discuss major changes before investing time in implementation.

## Development Requirements

Ensure you have the following installed:

- Node.js (LTS recommended).
- npm.
- PostgreSQL.
- Git.
- A code editor of your choice.
- An API testing tool such as Postman or Insomnia.

## Setting Up the Project

### 1. Fork the Repository

Fork the Paideia repository to your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/ordo-chao/paideia.git

cd paideia
```

### 3. Add the Upstream Repository

```bash
git remote add upstream https://github.com/ordo-chao/paideia.git
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Configure Environment Variables

Create a `.env` file in the project root.

```bash
cp .env.example .env
```

If an `.env.example` file is not available, refer to the project documentation or ask the maintainers for the required environment variables.

Never commit your `.env` file or expose credentials in your contributions.

### 6. Configure the Database

Create a PostgreSQL database and configure the database connection using the environment variables.

Run the project's database migrations before starting the application.

### 7. Start the Development Server

Use the development command defined in `package.json`.

For example:

```bash
npm run dev
```

The application should now be running locally.

## Project Structure

Paideia follows a modular backend architecture.

Contributors should respect the existing project structure when introducing new functionality.

The main directories include:

| Directory | Responsibility |
|---|---|
| `Config/` | Application configuration and integrations. |
| `Controllers/` | Request handling and response management. |
| `Middleware/` | Authentication, authorization, validation, and request processing. |
| `Models/` | Sequelize database models and relationships. |
| `Routes/` | API endpoint definitions and route registration. |
| `Services/` | Business logic and application services. |
| `Utils/` | Reusable utility functions and shared helpers. |
| `Tests/` | Automated tests. |

Avoid placing business logic directly inside route definitions or middleware when it belongs in a dedicated service or repository.

Follow the existing architectural patterns rather than introducing a completely different structure without discussion.

## Development Guidelines

### 1. Keep Changes Focused

Each contribution should address a specific issue or feature.

Avoid combining unrelated changes in a single pull request.

### 2. Maintain Existing Functionality

Ensure new changes do not unnecessarily break existing API contracts or functionality.

If a breaking change is necessary, document it clearly and explain the reason.

### 3. Follow Existing Architecture

- Keep controllers focused on HTTP request and response handling.
- Place reusable business logic in services or the appropriate application layer.
- Keep route definitions organized.
- Use middleware for cross-cutting request processing.
- Keep database operations consistent with existing repository patterns.

### 4. Validate Input

All incoming request data should be validated before processing.

Do not blindly trust request bodies, query parameters, headers, or URL parameters.

### 5. Handle Errors Properly

Use the application's established error-handling mechanisms.

Avoid exposing internal stack traces, database errors, secrets, or sensitive application details in API responses.

### 6. Maintain Backward Compatibility

Where possible, preserve existing API behavior.

Changes affecting existing endpoints, request bodies, response formats, or database structures should be documented.

## Coding Standards

Contributors are expected to write code that is readable, maintainable, and consistent with the existing codebase.

General guidelines:

- Use meaningful variable and function names.
- Keep functions focused on a single responsibility.
- Avoid unnecessary code duplication.
- Use ES modules where consistent with the existing codebase.
- Use `async/await` for asynchronous operations.
- Handle rejected promises and asynchronous errors appropriately.
- Avoid hardcoded credentials and environment-specific configuration.
- Remove unused imports, variables, and debugging statements.
- Add comments where implementation details are not immediately obvious.
- Avoid introducing unnecessary dependencies.

## Database and Migrations

Database changes must be accompanied by appropriate migrations.

When modifying Sequelize models:

1. Ensure the model reflects the intended database structure.
2. Create a corresponding migration.
3. Consider existing records and backward compatibility.
4. Define appropriate constraints and indexes.
5. Avoid destructive database operations without explicit justification.
6. Ensure migrations can be rolled back where supported.

Never rely solely on model synchronization to introduce production database changes.

## Testing

Contributors should test their changes before submitting a pull request.

Depending on the nature of the contribution, testing should include:

- Unit tests.
- Integration tests.
- API endpoint testing.
- Database operation testing.
- Authentication and authorization testing.
- Input validation and error-handling tests.

Run the available test suite:

```bash
npm test
```

If your contribution introduces new functionality, include relevant tests.

Ensure existing tests continue to pass.

If automated tests cannot cover a particular change, explain how it was manually verified in the pull request.

## Security Guidelines

Security is a priority for Paideia.

Contributors must:

- Never commit API keys, passwords, tokens, or private credentials.
- Validate and sanitize incoming data.
- Apply appropriate authentication and authorization checks.
- Avoid exposing sensitive information in API responses.
- Use parameterized database operations or Sequelize's safe query mechanisms.
- Follow secure session and token-handling practices.
- Avoid introducing vulnerable or unnecessary dependencies.
- Apply appropriate rate limiting to sensitive endpoints.
- Avoid logging passwords, access tokens, or other sensitive information.

If you discover a security vulnerability, do not disclose it publicly through GitHub issues.

Instead, follow the instructions in [SECURITY.md](SECURITY.md).

## Commit Message Guidelines

Write clear and descriptive commit messages.

We recommend the Conventional Commits format:

```text
<type>(<scope>): <description>
```

Common commit types:

| Type | Description |
|---|---|
| `feat` | Introduces a new feature. |
| `fix` | Fixes a bug. |
| `docs` | Documentation changes. |
| `refactor` | Code restructuring without changing functionality. |
| `test` | Adds or updates tests. |
| `perf` | Performance improvements. |
| `security` | Security-related improvements. |
| `chore` | Maintenance and dependency updates. |
| `ci` | CI/CD pipeline changes. |

Examples:

```bash
feat(assignments): add assignment submission endpoint

fix(auth): prevent unauthorized access to protected routes

refactor(users): extract user business logic into service

test(announcements): add announcement controller tests

security(middleware): strengthen request validation
```

## Pull Request Process

We use pull requests to review and integrate contributions.

### 1. Create a Branch

Create a descriptive branch from the latest upstream development branch.

```bash
git checkout main

git pull upstream main

git checkout -b feat/your-feature-name
```

Use appropriate prefixes:

- `feat/` for new features.
- `fix/` for bug fixes.
- `refactor/` for code restructuring.
- `docs/` for documentation.
- `security/` for security improvements.

### 2. Implement Your Changes

Make your changes while following the development and coding guidelines.

### 3. Test Your Changes

Run the available tests and verify that your implementation works as expected.

### 4. Commit Your Changes

```bash
git add .

git commit -m "feat(scope): describe your change"
```

### 5. Push Your Branch

```bash
git push origin feat/your-feature-name
```

### 6. Open a Pull Request

Open a pull request against the appropriate upstream branch.

Your pull request should include:

- A clear and descriptive title.
- A summary of the changes.
- The problem being addressed.
- Any relevant issue references.
- Testing performed.
- Screenshots or API examples where applicable.
- Database migration details where applicable.
- Any breaking changes or additional considerations.

### 7. Code Review

Maintainers will review your contribution.

You may be asked to:

- Make requested changes.
- Fix failing tests.
- Improve documentation.
- Address security or performance concerns.
- Explain implementation decisions.

Please respond constructively to review feedback.

Once approved, your contribution may be merged by a project maintainer.

## Reporting Bugs

If you encounter a bug, open a GitHub issue.

Include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Relevant error messages.
- Node.js and PostgreSQL versions, where relevant.

Avoid including passwords, tokens, personal information, or other sensitive data in issue reports.

## Suggesting Features

Feature suggestions are welcome.

When proposing a feature, explain:

- The problem it solves.
- Why it would be useful.
- How it could work.
- Whether it introduces breaking changes.
- Any relevant implementation considerations.

Major architectural changes should be discussed with maintainers before implementation.

## Community Guidelines

All contributors are expected to maintain a respectful and collaborative environment.

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

We believe open-source development should encourage knowledge sharing, collaboration, and opportunities for developers to learn and grow.

## Thank You!

Thank you for contributing to Paideia.

Every bug report, feature request, documentation improvement, code review, and pull request helps make the project better.

**Happy contributing!**

The Paideia Maintainers  
[ordo-chao/paideia](https://github.com/ordo-chao/paideia)
