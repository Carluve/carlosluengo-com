---
publishDate: 2025-05-25T00:00:00Z
title: 'Fixing 1-2-3 Math with Jules: How Google’s AI Coding Agent Revived My Broken App'
excerpt: 'In this post, I share how I used Jules, Google’s asynchronous coding assistant, to fix a broken educational game project I had abandoned. The app, 1-2-3 Math, had various issues—broken buttons, language-switching…'
image: 'media:blog/fixing-123-math-with-jules/202505_02jules.png'
imageAlt: 'Jules task view with its step-by-step fix plan on the left and the edited app.js on the right'
category: 'IA'
tags:
  - 'ai'
  - 'development'
  - 'google'
  - 'javascript'
  - 'jules'
  - 'ai coding'
lang: 'en'
metadata:
  title: 'Fixing 1-2-3 Math with Jules, Google''s AI Coding Agent'
---

In this post, I share how I used [Jules](https://jules.google), Google’s asynchronous coding assistant, to fix a broken educational game project I had abandoned. The app, [1-2-3 Math](/blog/123-math/), had various issues—broken buttons, language-switching bugs, and general logic problems. I decided to test Jules as a dev assistant and was positively surprised.

## 🤖 What is Jules?

Jules is an experimental tool from Google Labs. Think of it as a GPT-based developer agent that understands your repo, can reason through issues asynchronously, and even make pull requests with real code suggestions. You just describe your problem in natural language, and Jules builds a step-by-step plan, implements the changes, and pushes commits back.

#### 📸 Screenshot of Jules plan and code fix

![Jules task view: the step-by-step plan to fix the app next to the edited app.js](media:blog/fixing-123-math-with-jules/202505_02jules.png)

## 💡 Why I Used Jules

The app was failing in several critical ways:

- Navigation buttons didn’t work.
- Levels weren’t loading properly.
- Language toggling between Spanish and English was broken.
- Game logic and thresholds were hardcoded and incorrect.

I didn’t want to spend hours debugging the front-end logic, so I gave Jules a try.

## ⚙️ How Jules Helped

Jules broke the task into a detailed checklist:

- Fix JavaScript structural issues.
- Repair menu button (`btn-jugar`) navigation.
- Rebuild level rendering logic.
- Enable dynamic language switching.
- Adjust game settings (rounds, thresholds).
- Ensure correct flow: name > level > play.

Each step was tracked, executed, and documented. In the final commit, Jules:

- Removed duplicate functions.
- Rewrote navigation and menu logic.
- Fixed level visibility CSS bugs.
- Introduced a cleaner language-switching mechanism.
- Recalibrated the level threshold logic to 70% dynamically.

#### 📸 Screenshot of merged Pull Request on GitHub

![Merged Pull Request on GitHub](media:blog/fixing-123-math-with-jules/202505_04jules.png)

## ✅ Benefits of Using Jules

- **Speed**: Jules fixed everything in less than 10 minutes of actual time investment from my side.
- **Clarity**: Clear commit messages and explanations at each step.
- **Autonomy**: I could just approve plans and see working results, with very little micromanagement.
- **Confidence**: I had control to test, verify and merge safely.

## 🔚 Conclusion

Jules isn’t just a toy; it’s a powerful productivity multiplier for developers. For projects that are small, experimental, or stuck in debugging limbo, it feels like having a reliable junior dev always available. For me, it helped bring [1-2-3 Math](/blog/123-math/) back to life.

I’ll definitely keep experimenting with Jules—especially for prototype-level work or legacy bugs.

---

#### 📸 Screenshot of Jules homepage

![Jules homepage](media:blog/fixing-123-math-with-jules/202505_03jules.png)
