# GitHub Setup Guide for DigiBank Project

## Current Situation Analysis

Based on the project analysis, here's what we found:

1. **Main Repository**: Already has git initialized with remote pointing to `https://github.com/IsmailAnes/DigiBank.git`
2. **Nested Git Repository**: `src/reactit-digibank-profile` has its own `.git` folder with remote `http://git.reactit.agency/root/reactit-digibank-profile.git`
3. **Other reactit- modules**: Don't have their own git repositories (they're just folders)
4. **Dependencies**: All reactit- modules are referenced as local file dependencies in `package.json`

## Recommended Steps for Best GitHub Setup

### Step 1: Clean Up Nested Git Repository ⚠️ IMPORTANT

**Issue**: `src/reactit-digibank-profile` has its own git repository, which can cause problems:
- Git won't track files inside nested repositories by default
- Can cause confusion when committing
- May have different commit history

**Options**:

#### Option A: Remove nested git and include directly (RECOMMENDED)
If you want all code in one repository:
```bash
# Remove the nested git repository
rm -rf src/reactit-digibank-profile/.git
```

#### Option B: Convert to Git Submodule
If you want to keep it as a separate repository but link it:
```bash
# Remove from main repo first
git rm -r --cached src/reactit-digibank-profile
# Then add as submodule (after creating new repo for it)
git submodule add <new-repo-url> src/reactit-digibank-profile
```

**Recommendation**: Use Option A since you're using local file dependencies and want everything in one repo.

---

### Step 2: Update .gitignore

Your current `.gitignore` is good, but let's enhance it for React Native best practices:

**Additions needed**:
- `.env` files (if you plan to use them)
- iOS user-specific files
- Android build artifacts
- Metro bundler cache
- More comprehensive coverage

---

### Step 3: Remove Old Remote and Set New One

Since this was from another GitHub, you may want to:
1. Remove the old remote
2. Add your new remote
3. Optionally start fresh history (or keep existing)

**Commands**:
```bash
# Check current remote
git remote -v

# Remove old remote (if needed)
git remote remove origin

# Add your new remote
git remote add origin <your-new-github-repo-url>

# Verify
git remote -v
```

---

### Step 4: Clean Up Build Artifacts

Before first commit, ensure build artifacts are not tracked:

```bash
# Remove any tracked build files
git rm -r --cached android/app/build/ 2>/dev/null || true
git rm -r --cached android/build/ 2>/dev/null || true
git rm -r --cached ios/build/ 2>/dev/null || true
git rm -r --cached ios/Pods/ 2>/dev/null || true
git rm -r --cached ios/digibank.xcodeproj/project.xcworkspace/xcuserdata/ 2>/dev/null || true
git rm -r --cached ios/digibank.xcworkspace/xcuserdata/ 2>/dev/null || true
git rm -r --cached ios/instrumentscli*.trace/ 2>/dev/null || true
```

---

### Step 5: Verify Sensitive Files

**Already handled**:
- ✅ `android/local.properties` is in `.gitignore`
- ✅ `debug.keystore` is in `.gitignore` (except debug.keystore)

**Check for**:
- `.env` files (should be ignored)
- API keys in code (found some commented out - that's fine)
- Production keystores (should never be committed)

---

### Step 6: Create/Update README.md

Create a comprehensive README with:
- Project description
- Setup instructions
- How to run the project
- Information about the reactit- modules structure

---

### Step 7: Initial Commit Strategy

**Option A: Keep existing history**
```bash
# Just push to new remote
git push -u origin main
```

**Option B: Fresh start (if you want clean history)**
```bash
# Remove .git and start fresh
rm -rf .git
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-new-repo-url>
git push -u origin main
```

---

### Step 8: Configure GitHub Repository Settings

After pushing:
1. **Branch Protection**: Set up branch protection rules for `main`
2. **Issues & Projects**: Enable if you want to track issues
3. **Actions**: Set up CI/CD if needed
4. **Secrets**: Add any required secrets in Settings > Secrets

---

## Quick Setup Checklist

- [ ] Remove nested `.git` from `src/reactit-digibank-profile` (if using Option A)
- [ ] Update `.gitignore` with enhanced rules
- [ ] Remove old remote and add new one
- [ ] Clean up build artifacts from git tracking
- [ ] Verify no sensitive files are tracked
- [ ] Create/update README.md
- [ ] Make initial commit (or push existing)
- [ ] Push to new GitHub repository
- [ ] Configure GitHub repository settings

---

## Recommended .gitignore Enhancements

Here are additional patterns to consider adding:

```
# Environment variables
.env
.env.local
.env.*.local

# Metro bundler
.metro-health-check*

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# React Native
*.jks
*.p8
*.p12
*.key
*.mobileprovision
*.orig.*
web-build/

# Testing
coverage/
.nyc_output/
```

---

## Notes About reactit- Modules

Since these are standalone React Native projects but used as local dependencies:
- They're included directly in the repository (monorepo approach)
- No need for separate repositories or npm publishing
- Each has its own `package.json` for development purposes
- Main `package.json` references them as `file:./src/reactit-*`

This is a valid approach for a monorepo structure!

