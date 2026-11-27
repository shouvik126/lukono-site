# Lukono Website, Privacy Policy & Terms of Service

This directory contains the public landing page, Privacy Policy, and Terms of Service for **Lukono** (`com.shouvikpradhan.lukono`).

These files are completely static, self-contained, and ready to be hosted as a standalone public GitHub repository using **GitHub Pages** (or Vercel / Netlify / Cloudflare Pages).

---

## 🚀 Quick Step-by-Step: Separate & Host on GitHub Pages

Follow these simple steps to move this folder into its own public GitHub repository:

### Step 1: Create a New GitHub Repository
1. Go to [GitHub](https://github.com/new) and create a new repository.
2. Recommended repository name: `lukono-site` or `lukono`.
3. Set the visibility to **Public** (required for free GitHub Pages and public accessibility by Google Cloud verification team, Google Play, and Apple App Store review).
4. Do **not** initialize with a README (you will push this folder).

### Step 2: Push this `website` Directory to the New Repo
Open your terminal and run:

```bash
# Navigate to the website directory
cd /Users/shouvikpradhan/SHOUVIK/Project/flutter/lukono/website

# Initialize git in this directory
git init
git add .
git commit -m "Initial commit of Lukono public website and legal policies"
git branch -M main

# Link to your new repository (replace YOUR_USERNAME and YOUR_REPO with your GitHub details)
git remote add origin https://github.com/shouvik126/lukono-site.git

# Push the files
git push -u origin main
```

*(Note: If you want to keep `website/` in your main Flutter repo as well, you can just copy this folder anywhere else before running `git init`)*.

### Step 3: Enable GitHub Pages
1. In your new GitHub repository, click **Settings** (top tab).
2. In the left sidebar, click **Pages** (under the "Code and automation" section).
3. Under **Build and deployment > Source**, select **Deploy from a branch**.
4. Set the branch to `main` and folder to `/ (root)`, then click **Save**.
5. Within 1–2 minutes, your website will be live at:
   `https://shouvik126.github.io/lukono-site/` (or your custom domain).

---

## 📋 URLs to Submit to Verification Portals

Once GitHub Pages is live, use the following URLs for your application submissions:

| Service / Portal | Setting Field | URL to Submit |
| :--- | :--- | :--- |
| **Google Cloud Console** (OAuth Consent Screen) | **Application Home page** | `https://shouvik126.github.io/lukono-site/` |
| **Google Cloud Console** (OAuth Consent Screen) | **Application Privacy Policy link** | `https://shouvik126.github.io/lukono-site/privacy.html` |
| **Google Cloud Console** (OAuth Consent Screen) | **Application Terms of Service link** | `https://shouvik126.github.io/lukono-site/terms.html` |
| **Google Play Console** | **Store presence &gt; App content &gt; Privacy Policy** | `https://shouvik126.github.io/lukono-site/privacy.html` |
| **Apple App Store Connect** | **App Information &gt; Privacy Policy URL** | `https://shouvik126.github.io/lukono-site/privacy.html` |
| **Apple App Store Connect** | **Marketing URL / Support URL** | `https://shouvik126.github.io/lukono-site/` |

The site's App Store buttons link to the live listing: `https://apps.apple.com/us/app/lukono-password-manager-2fa/id6831678055`. Paywall legal links in the app point to `privacy.html` and Apple's Standard EULA; the site's `terms.html#subscriptions` section covers Lukono Pro billing.

*(If you attach a custom domain like `https://lukono.app`, replace the GitHub Pages prefix accordingly).*

---

## 🔒 Google Cloud OAuth Verification Checklist

When moving your Google Cloud app from **Testing** to **In Production**, Google Trust & Safety conducts automated and human audits. This website is specifically engineered to satisfy their strict requirements:

1. ✅ **Application Name Matching**: The website prominently features the exact application name (`Lukono`) and brand logo.
2. ✅ **Active & Public Links**: Both Privacy Policy and Terms of Service are directly linked in the header and footer of every page.
3. ✅ **Drive OAuth Scope Disclosure**: The Privacy Policy explicitly names the requested scope (`https://www.googleapis.com/auth/drive.appdata`) and describes that access is confined strictly to the hidden `appDataFolder` (`lukono_vault_sync.json`).
4. ✅ **Personal File Isolation**: Clearly declares that Lukono has **no access** to personal files, photos, videos, or documents on Google Drive.
5. ✅ **Limited Use Requirement Statement**: Contains the mandatory Google verbiage:
   > *"Lukono's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements."*
6. ✅ **Data Deletion Procedures**: Includes step-by-step instructions for users on deleting local data and disconnecting Google Drive via `myaccount.google.com/permissions`.
7. ✅ **Developer Contact**: Clear developer contact email (`shouvikpradhan126@gmail.com`) for user inquiries.

---

## 🎨 File Structure

```
website/
├── index.html        # Modern homepage with live password tool, 2FA simulation & FAQ
├── privacy.html      # Google Cloud & App Store compliant Privacy Policy
├── terms.html        # Comprehensive Terms of Service & zero-knowledge disclaimers
├── css/
│   └── style.css     # Stone 950 obsidian & warm ember theme matching Flutter app
├── js/
│   └── main.js       # Interactive JS (Password generator, TOTP ticker, FAQ accordion)
├── assets/
│   └── lukono_logo.png # High-resolution Lukono brand logo
└── README.md         # Deployment and submission instructions
```
