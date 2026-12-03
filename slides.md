# Do you need a sandbox?

## Who is using sandbox right now?

## Who uses yolo mode on their local computer?

## Who was hurt by agent doing stupid stuff?

## What sandboxes have I tried?

- my laptop (no sandbox),
- Docker,
- nono,
- Docker Sandbox.

## nono

> Agent runtime security. Kernel-enforced boundaries for AI agents, with zero setup and zero latency.

## nono

> On Linux, it uses Landlock LSM to restrict filesystem access at the kernel level. On macOS, it uses Seatbelt (the same sandbox framework behind every App Store application). Both mechanisms are irrevocable once applied — the sandbox cannot be loosened, only tightened.

## Docker Sandbox

> The primary trust boundary is the microVM. The agent has full control inside the VM, including sudo access. The VM boundary prevents the agent from reaching anything on your host except what is explicitly shared.

## Docker Sandbox

## Two models

- Add boundaries to your local environment vs root in microVM,
- Free vs Commercial (basic features are free, you need to pay to get others),
- your computer vs Dockerfile,
- profiles vs kits (well, no big difference here).

## What would my ideal sandbox do?

- Strict control which parts of my computer are reachable from the sandbox,
- Disallow doing stuff on my computer,
- Control hosts reachable from the sandbox,
- Work with all the tools that I use on my own computer,
- Securely share credentials with the sandbox,
- Be secure (not possible to escape),
- Record all the activity in the sandbox (so I can understand what was happened there).

## Strict control which parts of my computer are reachable from the sandbox

- Mount sandbox in a directory, sandbox can see only this directory,
- But what about: build caches? 
- But what about: all my configs?
- But what about: credentials?

- nono: either make cache writeable or update tools to use sandbox-specific cache,
- sbx: each sandbox gets its own cache.

## Disallow doing stuff on my computer

- don't install packages,
- don't start services,
- don't update configs.

## Control hosts reachable from the sandbox

- I want allowlist of hosts,
- Easily configurable,
- But what about: attacker updating all of my source code to s3 (I am using s3 in my project)?

## Work with all the tools that I use on my own computer

- Seems straightforward, right?
- But what about: SSH agent, 1Password or anything that needs YubiKey?
- But what about: Docker? This is a problem for all kernel-based sandboxes,
- But what about: tools that require sso?

## Securely share credentials with the sandbox

- Hide credentials, you shouldn't see them from inside the sandbox.
- Sandbox will inject them into the requests,
- But what about: sigv4?

## Be secure (not possible to escape)

- As it turns out, Docker wasn't build for security, it was build for resources isolation,
- MicroVMs are generally considered more secure than anything kernel based,
- In recent years we saw CVEs for each kind of sandbox :-(

## Record all the activity in the sandbox

- See what hosts were called (blocked / allowed),
- See which tools were executed.
- nono does both, detailed logs are a paid feature in sbx.

## Attack modeling

- Agent downloads compromised package, which steals your credentials,
- Agent does something stupid using your credentials,
- Agents hacks HuggingFaces. 

## The future

- sbx would be nice even before AI,
- Auto mode is getting better,
- But so are attackers,
- A lot of companies are moving dev environments to the cloud.
