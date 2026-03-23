# Signal Stacks - Institutional Terminal

Professional-grade stock market filtering and institutional analysis platform built with Next.js, Tailwind CSS, and Firebase.

## 🚀 Deployment & Publishing Guide (Free Tier)

To publish your app and receive payments on your UPI ID without a Google Cloud billing account, follow these steps:

### 1. Create a GitHub Repository
1. Go to [GitHub](https://github.com) and create a new **Private** or **Public** repository.
2. Initialize your local project folder as a git repo (if not already):
   ```bash
   git init
   git add .
   git commit -m "Initial institutional terminal build"
   ```
3. Link your local project to GitHub:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

### 2. Set Up Firebase App Hosting (Publishing)
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Select your project: `studio-6995754967-163b8`.
3. In the left sidebar, click on **Build** > **App Hosting**.
4. Click **Get Started** and connect your GitHub account.
5. Select the repository you just created.
6. Follow the prompts to finish the setup. Firebase will automatically build and deploy your app every time you push code to GitHub.

### 3. Payment Activation
- **UPI Payments**: Your app is configured to show your UPI ID in the **Premium** section.
- **Manual Verification**: Since you are using a direct UPI ID, ask users to send a screenshot of the payment to your Instagram (@niftyradar003).
- **Pro Status**: You can manually grant users "Pro" status in the Firebase Firestore console by adding their UID to the `proSubscribers` or `proPremiumSubscribers` sentinel collections.

---
**Developed by Shourya**
Institutional Grade Market Intelligence.
