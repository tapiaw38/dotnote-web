const now = Date.now()
const hour = 3600e3
const note = (id, notebookId, title, status, tags, age, body, extra = {}) => ({
  id, notebookId, title, status, tags, body, updatedAt: now - age * hour, createdAt: now - 400 * hour, ...extra,
})

export const library = {
  notebooks: [
    { id: 'work', name: 'Gateway', parentId: null },
    { id: 'api', name: 'API design', parentId: 'work' },
    { id: 'ops', name: 'Runbooks', parentId: 'work' },
    { id: 'home', name: 'Home', parentId: null },
    { id: 'read', name: 'Reading', parentId: null },
  ],
  notes: [
    note('n1', 'api', 'Rate limiting', 'Active', ['api', 'spec'], 0.2, `## Decision

Token bucket per API key. Bursts are fine, *sustained* abuse is not.

$$
tokens = \\min(capacity,\\; tokens + rate \\cdot \\Delta t)
$$

| Plan | Rate | Burst |
| --- | ---: | ---: |
| Free | 5/s | 20 |
| Team | 50/s | 200 |

> Clock skew between nodes breaks a naive window.

## To do

- [x] Pick the algorithm
- [ ] Return \`Retry-After\` on 429
- [ ] Load test with the [staging runbook](dotnote:3f1c2a90-5b7d-4e21-9c34-7a1d0e5b6c82)
`),
    note('3f1c2a90-5b7d-4e21-9c34-7a1d0e5b6c82', 'ops', 'Staging runbook', 'Active', ['ops'], 3, 'Before a load test, tell the on-call channel and scale the workers to four.\n'),
    note('n3', 'api', 'Error format', 'Completed', ['api'], 26, 'Every error has a stable code and a message a person can read.\n'),
    note('n4', 'home', 'Bread, take four', 'Active', ['kitchen'], 30, 'Same flour, 78% water, and leave it alone overnight this time.\n', { pinned: true }),
    note('n5', 'read', 'The Shape of Design', 'On hold', ['books'], 74, 'Chapter 3: ask why before how. Pick this up again after the move.\n'),
    note('n6', 'home', 'Balcony plants', 'Active', ['garden'], 100, 'The basil wants the corner. The fern absolutely does not.\n'),
    note('n7', 'ops', 'Rotate signing keys', 'Dropped', ['ops', 'security'], 190, 'Replaced by the managed keyring.\n'),
  ],
  templates: [],
  activity: {},
}
