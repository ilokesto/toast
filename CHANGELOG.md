# @ilokesto/toast

## 2.1.0

### Minor Changes

- 02ea427: Update Store to v3 and Overlay to its Store v3-compatible release, preserving shared Store identity and migrating toast state writes to the explicit set and update API.

## 2.0.4

### Patch Changes

- 810d554: Reset runtime pause ownership when clearing toast state so subsequent notifications expire normally and fresh pause cycles stay consistent with the store.
- 38b83e7: Render per-toast and per-type positions in their own viewport regions instead of hiding notifications outside the Toaster default position. Keep the row limit shared across regions and calculate headless offsets within each position.
- 7bc64ce: Prevent stale promise settlements from recreating cleared, removed or unmounted toast state or overwriting newer requests with the same ID. Preserve each caller's original fulfillment value or rejection and skip obsolete message resolvers.
- 82c82d6: Start queued toast lifetimes when displayed. Preserve remaining duration across limit changes and pauses, keep closing rows in their slot until removal, and reset updated IDs without consuming their lifetime in the queue.

## 2.0.3

### Patch Changes

- ad228c6: Retain comprehensive English API JSDoc in published declarations, including toast facade controls and lifecycle options.

## 2.0.2

### Patch Changes

- d2c0445: Require Node.js 24.22.1 or newer and use the security-patched 24.22.1 release for development and CI.

## 2.0.1

### Patch Changes

- 3143e12: Ensure stale Toaster cleanup cannot unregister a replacement runtime and simplify typed toast facade dispatch.
- c72cdd4: Separate toast timer ownership and option resolution from runtime commands, and
  separate Toaster measurement, transports and static styles without changing its
  public API or presentation.
- Updated dependencies [6b429a4]
- Updated dependencies [e3b4d79]
- Updated dependencies [a921e3f]
  - @ilokesto/overlay@2.0.1
  - @ilokesto/store@2.0.1

## 2.0.0

### Major Changes

- dc598b5: Rebuild the shared state foundation with synchronous FIFO commit-snapshot
  notifications, immediate subscription disposal, independent callback registrations,
  and aggregated delivery errors. These are intentional observable changes from
  recursive, fail-fast notification delivery.

  Expose structural ReadableStore and StoreApi contracts, createStore, and explicit
  set/update operations. State now exports framework-neutral construction and
  composition from its root, createReducer handles, and bind/bindReducer entrypoints
  for React, Vue, Solid, Svelte, and Angular. Existing convenience creators share the
  same foundation, and Svelte set now stores callable values without invoking them.
  Reducer results also preserve callable value identity, and handles retain the
  capability types of an explicitly supplied Store.

  Migrate Form, Overlay, and Toast to the new Store construction surface; Modal
  inherits Overlay's updated notification foundation. Preserve framework support,
  middleware ordering, reducer metadata, SSR snapshots, and package capabilities.
  Packed Form verification inherits the root pnpm version so its local Store
  tarball override is honored in isolated consumer projects.

  See the bilingual State advanced migration guide and Store notification semantics.
  Version application and publishing are intentionally left to a later Changesets run.

### Patch Changes

- 53d16e2: Correct documentation frontmatter, MDX comments, and table syntax so package-owned content builds in the official monorepo documentation application.
- bb26d48: Point package repository links to the ilokesto organization monorepo and update the fetcher homepage before retiring the legacy repositories.
- 76560b8: Introduce Changesets for automated versioning and changelog management
- 2df07e4: Resolve facade-created toasts without an explicit position to the mounted Toaster's configured position. Fixes #49.
- 9c3db7c: Preserve the configured toast position when using the manual-popover top-layer transport. Fixes #42.
- 5aeba19: Clear removed Toaster default options for future toasts while preserving already resolved toast items. Fixes #12.
- Updated dependencies [bb26d48]
- Updated dependencies [1e02b6c]
- Updated dependencies [fdf305c]
- Updated dependencies [50f99c2]
- Updated dependencies [de8ebec]
- Updated dependencies [dc598b5]
- Updated dependencies [c850635]
- Updated dependencies [f3be972]
  - @ilokesto/store@2.0.0
  - @ilokesto/overlay@2.0.0
