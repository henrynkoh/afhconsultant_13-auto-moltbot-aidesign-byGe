# Push to GitHub (SSH)

Use these commands in your project folder to push everything to your repo via SSH.

**Repo (from your screenshot):**  
`https://github.com/henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byGe`  
**SSH URL:**  
`git@github.com:henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byGe.git`

Your MacBook Pro SSH keys (Read/write) are already set up in GitHub, so you can push without a password.

---

## One-time setup (run in Terminal)

```bash
cd "/Users/henryoh/Documents/AFHconsultant_13(auto moltbot aidesign)byGe"

# Initialize git (skip if already done)
git init

# Add remote via SSH (skip if already added)
git remote add origin git@github.com:henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byGe.git

# If you already had a different remote, set URL to SSH:
# git remote set-url origin git@github.com:henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byGe.git
```

---

## Push all files

```bash
cd "/Users/henryoh/Documents/AFHconsultant_13(auto moltbot aidesign)byGe"

git add -A
git commit -m "Initial commit: AFH Consultant Cookbook (Next.js, curriculum, landing, docs, ads)"
git branch -M main
git push -u origin main
```

If the repo already has content (e.g. README created on GitHub), use:

```bash
git pull origin main --rebase
git push -u origin main
```

---

## Summary

- **SSH clone URL:** `git@github.com:henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byGe.git`
- **Landing page “View on GitHub”** already points to:  
  `https://github.com/henrynkoh/afhconsultant_13-auto-moltbot-aidesign-byGe`

No changes needed for SSH or repo URL in the app.
