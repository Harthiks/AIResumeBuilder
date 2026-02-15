# Test Checklist — Resume Builder

Use this checklist to verify all features work as expected.

---

## 1. All form sections save to localStorage

- [ ] Open **Builder** and fill: name, email, summary, experience, education, skills, projects, links.
- [ ] Refresh the page (F5) or close and reopen the tab.
- [ ] Confirm all entered data is still present.

---

## 2. Live preview updates in real-time

- [ ] On **Builder**, keep the preview panel visible.
- [ ] Edit name, summary, or add/remove experience/skills.
- [ ] Confirm the preview panel updates immediately without saving or refreshing.

---

## 3. Template switching preserves data

- [ ] Fill some resume fields on **Builder**.
- [ ] Go to **Preview** and switch template (e.g. Modern ↔ Classic).
- [ ] Confirm resume content is unchanged; only layout/style changes.

---

## 4. Color theme persists after refresh

- [ ] On **Preview** (or Builder if theme is there), select a non-default color theme.
- [ ] Refresh the page.
- [ ] Confirm the selected theme is still applied.

---

## 5. ATS score calculates correctly

- [ ] On **Preview**, note the ATS score.
- [ ] Add/remove: name, email, summary (>50 chars), 1 experience with bullets, 1 education, 5+ skills, 1 project, phone, LinkedIn, GitHub, action verbs in summary.
- [ ] Confirm score changes by the expected amounts (e.g. +10 for name, +15 for experience with bullets, etc.) and caps at 100.

---

## 6. Score updates live on edit

- [ ] On **Preview**, change resume content via **Back to Builder** (or use Builder + Preview in two tabs with same data).
- [ ] Return to **Preview** (or refresh if same context).
- [ ] Confirm the ATS score and suggestions update to match the current resume (no stale score).

---

## 7. Export buttons work (copy / download)

- [ ] **Copy Resume as Text**: click and paste into a text editor; confirm content matches resume.
- [ ] **Download PDF**: click and confirm print dialog opens or file downloads; printed/output content matches resume.

---

## 8. Empty states handled gracefully

- [ ] Load app with empty or minimal resume (e.g. clear localStorage and reload).
- [ ] Confirm no crashes; preview shows empty or placeholder content; ATS score shows 0–low score and suggestions.
- [ ] Add sections one by one; confirm no errors when sections are empty.

---

## 9. Mobile responsive layout works

- [ ] Resize browser to mobile width (~375px) or use DevTools device mode.
- [ ] Check **Builder** and **Preview**: no horizontal scroll, buttons/forms usable, ATS block and preview readable.

---

## 10. No console errors on any page

- [ ] Open DevTools → Console.
- [ ] Visit **Home**, **Builder**, **Preview**; perform: edit fields, switch template, change theme, copy, download.
- [ ] Confirm no red errors in console (warnings are acceptable if known).

---

*When all items are checked, core flows and ATS scoring are verified.*
