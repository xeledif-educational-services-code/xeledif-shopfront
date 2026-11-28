# Git and GitHub Workflow

## Commit message convention

Use concise, descriptive commit messages with an optional category prefix:

- `feat: add homepage hero section`
- `feat: implement mobile navigation`
- `fix: correct contact link`
- `style: refine mobile layout`
- `docs: update deployment guide`
- `refactor: organise JavaScript`
- `test: add navigation checks`

## Suggested workflow

1. Inspect repository status.
2. Confirm task and scope.
3. Create a branch for substantial work when appropriate.
4. Implement the task.
5. Test the change.
6. Review the diff.
7. Commit with a descriptive message.
8. Push only when authorised and remote access is configured.
9. Update documentation and backlog.

## Branching

For a small site, avoid an unnecessarily complex branching strategy. Use `main` for stable work and feature branches for substantial isolated changes, such as:

- `feature/homepage`
- `feature/services`
- `feature/lms-showcase`
- `feature/contact`
- `feature/responsive-navigation`
- `fix/mobile-overflow`

The Agent may use a simpler workflow for small changes, documenting the reason.

## Safety

- Do not commit passwords, API keys, private credentials or sensitive personal data.
- Review the diff before committing.
- Confirm destructive changes before proceeding.
- Avoid force-pushing unless specifically authorised and the consequences are understood.
