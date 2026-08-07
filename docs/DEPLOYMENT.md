# 🚀 InterVue AI - Deployment & Operations Guide

Production deployment guide for deploying **InterVue AI** on Vercel, Firebase, or Docker.

---

## 📑 Table of Contents
- [1. Vercel Deployment (Recommended)](#1-vercel-deployment-recommended)
- [2. Docker Deployment](#2-docker-deployment)
- [3. Firebase Authentication Setup](#3-firebase-authentication-setup)
- [4. Environment Variables Checklist](#4-environment-variables-checklist)

---

## 1. Vercel Deployment (Recommended)

Next.js App Router applications deploy natively on [Vercel](https://vercel.com).

### Step-by-Step Vercel Setup:

1. **Push Repository to GitHub:**
   ```bash
   git add .
   git commit -m "feat: complete InterVue AI production deployment"
   git push origin main
   ```

2. **Import Project into Vercel:**
   - Go to [Vercel Dashboard](https://vercel.com/new).
   - Select your GitHub repository `intervue-ai`.
   - Framework Preset: **Next.js**.

3. **Configure Environment Variables in Vercel:**
   Add the following keys in Vercel Project Settings -> Environment Variables:
   - `GROQ_API_KEY`: Your Groq API key
   - `NEXT_PUBLIC_GROQ_MODEL`: `llama-3.1-8b-instant`
   - `NEXT_PUBLIC_FIREBASE_API_KEY`: Your Firebase API key
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`: `your-app.firebaseapp.com`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`: `your-app-id`

4. **Deploy:** Click **Deploy**. Vercel will build static pages and host API Route Handlers globally.

---

## 2. Docker Deployment

If deploying to AWS ECS, GCP Cloud Run, or DigitalOcean:

### Create `Dockerfile`
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "start"]
```

### Build & Run Container:
```bash
docker build -t intervue-ai .
docker run -p 3000:3000 --env-file .env.local intervue-ai
```

---

## 3. Firebase Authentication Setup

1. Open [Firebase Console](https://console.firebase.google.com/).
2. Navigate to **Authentication** -> **Sign-in method**.
3. Enable **Google Auth** and **Email/Password Auth**.
4. Add your production domain (`intervue-ai.vercel.app`) under **Authorized domains**.
