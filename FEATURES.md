# CODERS-SOCIAL — feature map

Authentication is intentionally deferred. The current app runs in guest mode and is designed to add Supabase Auth later.

## 30 visual and experience features
1. Obsidian / midnight developer workspace.
2. Neon-lime brand accent and active states.
3. DM Sans interface typography.
4. DM Mono code and metadata typography.
5. Gradient brand mark.
6. Layered gradient surfaces.
7. Fine border treatment on cards and panels.
8. Soft ambient shadows and glows.
9. Hover lift on feed cards.
10. Animated hover feedback on primary actions.
11. Active navigation rail indicator.
12. Compact icon-and-label navigation.
13. Sticky desktop sidebar.
14. Responsive mobile bottom navigation.
15. Floating mobile create-post action.
16. Desktop three-column layout.
17. Tablet two-column layout.
18. Mobile single-column layout.
19. Responsive project-card grid.
20. Responsive community-card grid.
21. Code block window chrome.
22. Syntax-friendly monospace code presentation.
23. Author avatars with generated initials.
24. Verified-author visual marker.
25. Topic chips with interactive hover.
26. Live-feed status indicator.
27. Empty-state illustrations and actions.
28. Modal backdrop blur and elevation.
29. Toast feedback notifications.
30. Midnight, slate and high-contrast themes plus compact density.

## 30 practical features
1. Guest mode without sign-in.
2. Supabase connection through Vite environment settings.
3. Initial post loading from Supabase.
4. Local demo feed when Supabase is not configured.
5. Create and publish text posts.
6. Choose a programming language for a post.
7. Attach a code snippet to a post.
8. Add comma-separated topic tags.
9. Attach an image using Supabase Storage.
10. Attach a repository URL to a post.
11. Open a shared repository in a new tab.
12. Copy code snippets.
13. Search post text.
14. Search author handles and names.
15. Search topic tags.
16. Filter posts by programming language.
17. Sort posts by newest or popularity.
18. Like and unlike posts in the current session.
19. Persist likes to Supabase in guest mode.
20. Open a post discussion.
21. Add comments to Supabase.
22. Save and remove bookmarks in the current session.
23. Follow and unfollow suggested developers in the current session.
24. Copy a shareable post URL.
25. Publish open-source project cards.
26. Validate repository and demo URLs.
27. Open project repositories and live demos.
28. Browse developer community categories.
29. Display a future-ready notifications and messaging area.
30. Change theme and compact layout preferences.

## Supabase setup
1. Copy .env.example to .env.local for local development and fill in the project URL and public anon key.
2. Run supabase/schema.sql in the Supabase SQL Editor.
3. For a remote build, make the same two VITE_ values available through the project's .env file as requested by the project owner. Only the public anon key is suitable for browser code. Never use a service-role key in this app.
4. Authentication, private profiles, secure ownership, and production-grade anti-spam rules are a later phase. The SQL currently enables temporary public guest writes; do not treat this as production-secure.
