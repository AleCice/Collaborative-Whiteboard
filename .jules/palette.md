## 2024-06-12 - Added Confirmation Dialog for Destructive "Clear Frame" Action
**Learning:** Destructive actions without confirmation are a significant usability anti-pattern, especially in productivity applications like a whiteboard where users could lose their work with a single accidental click.
**Action:** When adding destructive actions, always include a non-blocking confirmation dialog (such as MUI's `Dialog` component) with accessible `aria-labelledby` and `aria-describedby` attributes to ensure users confirm their intent before proceeding.
