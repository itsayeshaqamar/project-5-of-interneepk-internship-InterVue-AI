# 🤝 Contributing to InterVue AI

Thank you for contributing to **InterVue AI**! Follow these guidelines to submit high-quality features and bug fixes.

---

## 🛠️ Development Workflow

1. **Fork & Clone:**
   ```bash
   git clone https://github.com/your-username/intervue-ai.git
   cd intervue-ai
   ```

2. **Create Feature Branch:**
   ```bash
   git checkout -b feature/add-custom-rubric
   ```

3. **Install & Run Dev:**
   ```bash
   npm install
   npm run dev
   ```

4. **Verify TypeScript & Linting:**
   ```bash
   npm run build
   ```

---

## 📐 Code Style & Commit Conventions

- Use **TypeScript strict mode**. Avoid explicit `any` types.
- Follow conventional commits format:
  - `feat: add new AI interviewer persona`
  - `fix: resolve voice dictation safari buffer overflow`
  - `docs: update API reference for summary endpoint`
