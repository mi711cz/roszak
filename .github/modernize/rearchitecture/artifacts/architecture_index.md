# Architecture Index

## Implementation Guide

**This index is not the full contract. Do not implement from this file alone; follow the artifact paths below.**

### Global artifacts
- `unit_graph.yaml`
  - who reads: all implementation workers
  - use for: unit boundaries, entry points, dependencies and shared references
  - how to consume: find the assigned unit and preserve its exported signature and source anchors
- `shared_modules.yaml`
  - who reads: workers touching configuration or layout code
  - use for: shared module migration strategy and field whitelist
  - how to read: filter rows where `used_by_units` includes the assigned unit
- `wire_contracts.yaml`
  - who reads: contact/form and routing workers
  - use for: static routes and external Formspree contract
  - how to read: filter rows where `unit` is the assigned unit or `global`
- `cross_unit_state.yaml`
  - who reads: all workers
  - use for: implicit state
  - how to read: no flows are currently recorded
- `project-structure.md`, `tech-stack.md`
  - who reads: all workers
  - use for: repository layout and existing technology facts

### Unit: home
- external trigger: `GET /`
- must read:
  - `units/home/behavior.yaml`
  - `units/home/bindings.yaml`
  - `units/home/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout, post-card
- before DONE report: list read artifacts, implemented must-preserve items, unresolved state, build output and route verification.

### Unit: about
- external trigger: `GET /about/`
- must read:
  - `units/about/behavior.yaml`
  - `units/about/bindings.yaml`
  - `units/about/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout
- before DONE report: list read artifacts, implemented must-preserve items, unresolved state, build output and route verification.

### Unit: contact
- external trigger: `GET /contact/`
- must read:
  - `units/contact/behavior.yaml`
  - `units/contact/bindings.yaml`
  - `units/contact/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: contact-form-submission
  - `shared_modules.yaml`: site-config, shared-layout
- before DONE report: list read artifacts, implemented must-preserve items, unresolved Formspree behavior, build output and route/form verification.

### Unit: categories
- external trigger: `GET /categories/`
- must read:
  - `units/categories/behavior.yaml`
  - `units/categories/bindings.yaml`
  - `units/categories/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout
- before DONE report: list read artifacts, implemented must-preserve items, unresolved state, build output and category route verification.

### Unit: impressum
- external trigger: `GET /impressum/`
- must read:
  - `units/impressum/behavior.yaml`
  - `units/impressum/bindings.yaml`
  - `units/impressum/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout
- before DONE report: list read artifacts, implemented must-preserve items, unresolved state, build output and route verification.

### Unit: services
- external trigger: `GET /leistungen/`
- must read:
  - `units/services/behavior.yaml`
  - `units/services/bindings.yaml`
  - `units/services/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout, post-navigation
- before DONE report: list read artifacts, implemented must-preserve items, unresolved state, build output and route verification.

### Unit: references
- external trigger: `GET /referenzen/`
- must read:
  - `units/references/behavior.yaml`
  - `units/references/bindings.yaml`
  - `units/references/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout, post-navigation
- before DONE report: list read artifacts, implemented must-preserve items, unresolved images, build output and route verification.

### Unit: not-found
- external trigger: `404.html`
- must read:
  - `units/not-found/behavior.yaml`
  - `units/not-found/bindings.yaml`
  - `units/not-found/unit_decomposition.yaml`
- relevant global rows:
  - `wire_contracts.yaml`: static-site-routes
  - `shared_modules.yaml`: site-config, shared-layout
- before DONE report: list read artifacts, implemented must-preserve items, unresolved state, build output and 404 verification.
