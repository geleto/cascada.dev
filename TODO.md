# TODO

## When the new kernel ships in `cascada-engine`

- [ ] **Array streaming** — Update `sites/cascada.dev/pages/index.md` ("Everything that can run concurrently, does" section) to mention that loop results can flow directly into downstream loops as a stream.

  Suggested copy:
  > **Streaming isn’t a special case.** In Cascada, any loop is stream processing - a regular `for` loop processes each item as it arrives, runs independent iterations concurrently, and assembles the results in the intended order. Those results can flow straight into the next loop the same way.

- [ ] **Path-level concurrent & versioned data (structured data section)** — Add a dedicated structured-data section (or expand the **"Every step sees its own moment in time."** callout in `sites/cascada.dev/pages/index.md` and reference it from the structured-data section) showing that the same transparent, no-special-syntax behavior extends down to individual paths inside complex nested objects and arrays (concurrent reads, writes, additions, deletions, and array operations, keeping earlier versions alive as long as in-flight operations need them).

  Suggested copy:
  > **Concurrency works down to individual paths inside your data.** Read, update, add, and delete across nested objects and arrays at once - updating `company.payments` while filtering `company.meetings` or adding to `company.employees`, with no locks and no race conditions. Just like with variables, writes don’t wait for earlier reads: Cascada keeps earlier versions of the data alive while in-flight operations still need them.
