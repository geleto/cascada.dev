# TODO

## When the new kernel ships in `cascada-engine`

- [ ] **Array streaming (`scatter`)** — Update `sites/cascada.dev/pages/index.md` ("Everything that can run concurrently, does" section) once the array/stream separation is gone. In the new kernel, Cascada arrays work as streams transparently (internally called `scatter`, explained as streaming in introductory docs): as items are added or changed in an array, any loop consuming it sees them as soon as they become available/settle, so loop results flow directly into downstream loops.

  Suggested copy:
  > **Streaming isn’t a special case.** In Cascada, even ordinary arrays stream transparently - as items are added or changed, any `for` loop consuming them starts on each item as soon as it settles, runs independent iterations concurrently, and assembles ordered results that can flow straight into the next loop the same way.

- [ ] **Path-level concurrent & versioned data (structured data section)** — Add a dedicated structured-data section (or expand the **"Every step sees its own moment in time."** callout in `sites/cascada.dev/pages/index.md` and reference it from the structured-data section) showing that the same transparent, no-special-syntax behavior extends down to individual paths inside complex nested objects and arrays (concurrent reads, writes, additions, deletions, and array operations, keeping earlier versions alive as long as in-flight operations need them).

  Suggested copy:
  > **Concurrency works down to individual paths inside your data.** Read, update, add, and delete across nested objects and arrays at once - updating `company.payments` while filtering `company.meetings` or adding to `company.employees`, with no locks and no race conditions. Just like with variables, writes don’t wait for earlier reads: Cascada keeps earlier versions of the data alive while in-flight operations still need them.
