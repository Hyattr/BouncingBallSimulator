---
description: Initialize git repository and make initial commit
---

1. Initialize git
// turbo
run_command(CommandLine="git init", Cwd=".", SafeToAutoRun=true)

2. Add all files
// turbo
run_command(CommandLine="git add .", Cwd=".", SafeToAutoRun=true)

3. Initial commit
// turbo
run_command(CommandLine="git commit -m \"Initial commit: Bouncing ball simulator\"", Cwd=".", SafeToAutoRun=true)

4. Create main branch
// turbo
run_command(CommandLine="git branch -M main", Cwd=".", SafeToAutoRun=true)
