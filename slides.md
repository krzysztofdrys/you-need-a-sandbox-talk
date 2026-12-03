# Do you need a sandbox?

## Who is using a sandbox right now?

<figure class="slide-illustration">
  <img src="img/sandbox.svg" alt="Sand bucket and shovel outlined in mint glitter">
</figure>

## Who uses YOLO mode on their local computer?

<figure class="slide-illustration">
  <img src="img/skateboarder.svg" alt="Skateboarder performing an ollie, outlined in mint glitter">
</figure>

## Who was hurt by an agent doing stupid stuff?

<figure class="slide-illustration">
  <img src="img/broken-heart.svg" alt="Broken heart outlined in mint glitter">
</figure>

## A few options for a sandbox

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

## A lot of tradeoffs

- Add boundaries to your local environment vs root in a microVM,
- Free vs Commercial (basic features are free, but you need to pay to get others),
- your computer vs a Dockerfile,
- local vs cloud (paid option by sbx),
- profiles (nono) vs kits (sbx) (well, no big difference here).

## What would my ideal sandbox do?

- Strictly control which parts of my computer are reachable from the sandbox,
- Disallow doing stuff on my computer,
- Control hosts reachable from the sandbox,
- Work with all the tools that I use on my own computer,
- Securely share credentials with the sandbox,
- Be secure (not possible to escape),
- Record all the activity in the sandbox (so I can understand what happened there).

## Strictly control which parts of my computer are reachable from the sandbox

- Mount the sandbox in a directory. The sandbox can see only this directory,
- But what about build caches?
- But what about all my configs?
- But what about credentials?

- nono: either make the cache writable or update tools to use a sandbox-specific cache,
- sbx: each sandbox gets its own cache.

## Disallow doing stuff on my computer

- don't install packages,
- don't start services,
- don't update configs.

## Control hosts reachable from the sandbox

- I want an allowlist of hosts,
- But maybe I want to allowlist endpoints as well?
- Maybe I want to inspect requests and make rules based on that? (nono does that for AWS)
- Easily configurable,
- But what about an attacker uploading all of my source code to s3? I need to whitelist s3, because I am using it in my project?

## Work with all the tools that I use on my own computer

- Seems straightforward, right? nono already has them, I can install them for sbx.
- But what about an SSH agent?
- But what about 1Password or anything that needs a YubiKey or SSO?
- But what about Docker? This is a problem for all kernel-based sandboxes.

## Securely share credentials with the sandbox

- Possibly specify credentials source (for example: 1Password or AWS Secrets Manager),
- Hide credentials. You shouldn't see them from inside the sandbox.
- The sandbox will inject them into the requests,
- But what about SigV4 or SSH?

## Be secure (not possible to escape)

- As it turns out, Docker wasn't built for security. It was built for resource isolation,
- MicroVMs are generally considered more secure than anything kernel-based,
- In recent years, we have seen CVEs for each kind of sandbox :-(

## Record all the activity in the sandbox

- See what hosts were called (blocked / allowed),
- See which tools were executed.
- nono does both. Detailed logs are a paid feature in sbx.

## Attack modeling

What are you afraid of?

- An agent downloads a compromised package, which steals your credentials,
- An agent corrupts library in the shared cache so malicious code is executed next time someone else is using this library,
- An agent does something stupid using your credentials (delete prod database?),
- An agent hacks Hugging Face.

## The future

- sbx would have been nice even before AI,
- Auto mode in claude/codex is getting better,
- But so are attackers,
- Maybe it's all pointless, as a lot of companies are moving dev environments to the cloud.
