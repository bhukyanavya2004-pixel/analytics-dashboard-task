# 🏗️ System Architecture

## Component Structure
The application follows an **Atomic Design** principle:
- **Atoms:** Buttons, Icons, Input fields (`src/components/ui`)
- **Molecules:** Search Bar, User Cards (`src/components/modules`)
- **Organisms:** The Sidebar, The Analytics Grid (`src/components/layout`)

## State Management
We utilize **React Context API** to avoid Prop Drilling:
1. `UserContext` fetches data from the mock API on mount.
2. `StatWidgets` consume specific data slices without re-rendering the entire tree.

## Performance Strategy
- **Lazy Loading:** Chart libraries are lazy-loaded to reduce initial bundle size.
- **Memoization:** `useMemo` is used on the "Recent Activity" table.
