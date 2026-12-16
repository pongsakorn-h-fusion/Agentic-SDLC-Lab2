# Load storage settings from the environment

As a developer, I want the storage connection to come from the environment, so that no key is stored in the repo.

## Acceptance criteria

- Given STORAGE_CONN is set, the app uses it
- Given it is missing, start-up stops with an error that names the variable
- The error never prints a value
- config/default.json has no connection string

Out of scope: Key Vault migration
