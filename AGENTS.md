# Breathe contribution rules

Use Node 24 and conventional commits. Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build` before finishing a change. `src/lib/` never imports UI or touches the network. Concentrations are the stored unit. Invalid input raises a typed error; never emit NaN, Infinity, or a clamped value. New behavior arrives with normal, boundary, and failure tests in the same commit. Never weaken or delete a test to make a change pass. Work on a branch, use one concern per PR, request review, address review in follow-up commits, then squash merge.
