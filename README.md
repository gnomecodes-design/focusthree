# focusthree
A Daily Priority &amp; Trade-Off Tracker
**[View Live Demo](https://animated-space-engine-964jgwqjpgwxf7494-8000.app.github.dev/)**

A lightweight web app that forces you to pick only **3 tasks for the day**, tag them by **Impact vs. Effort**, and move everything else into a **Later / Backlog** list.

---

## Problem Statement
People often write 15-item to-do lists, feel overwhelmed by choice, and spend their day finishing easy, low-value busywork instead of high-impact tasks. Standard to-do apps encourage endless hoarding rather than active prioritisation.

## Target User
Busy professionals balancing full-time work with caring and household commitments who need a simple way to protect their daily focus.

## v1 Scope (What I Built)
* **Hard 3-Task Cap:** Blocks adding a 4th active priority until a task is completed or moved to the backlog.
* **Impact & Effort Tags:** Quick labels (`High Impact` / `Low Impact` and `Quick` / `Heavy`) to help spot high-leverage work at a glance.
* **Later / Backlog List:** A holding area for non-urgent ideas so nothing gets lost without cluttering today's focus.
* **Daily Progress Bar:** Live visual counter tracking completed priorities (`0/3` to `3/3`).
* **Browser Persistence:** Automatically saves tasks in `localStorage` so your list stays intact on page refresh.

## What I Cut for v1 (Product Trade-Offs)
* **User accounts & login:** Kept the app single-device with zero sign-up friction so users can start prioritising in seconds.
* **Calendar sync & notifications:** Excluded external integrations to keep v1 focused on core decision-making.
* **Recurring tasks & deadlines:** Deliberately left out complex scheduling so each day starts with an intentional choice.

## Success Metric (How I'd Measure v1)
* **Primary Metric:** Percentage of active users who complete at least **2 of their 3** chosen daily priorities within 24 hours.
* **Secondary Metric:** Ratio of tasks moved to Backlog vs. forced into Today's list (measuring healthy scope control).

## Tech Stack & What I Learned
* **Built with:** Vanilla HTML5, CSS3, and JavaScript (ES6) — hosted on GitHub Pages.
* **Key Takeaways:** Managing application state cleanly, learning how to use GitHub, enforcing business rules in the DOM, and persisting user data locally with `localStorage`.