---
layout: layouts/base.njk
templateEngineOverride: njk,md
title: Cascada - Concurrency-first scripting and templating
home: true
---

<section class="hero" aria-labelledby="hero-title">
<div class="container">

# Cascada {id="hero-title"}

**Concurrency-first scripting and templating<br class="desktop-break"> for JavaScript and TypeScript**
{.tagline}

<div class="home-actions"><a class="home-button" href="#get-started">Get started <span aria-hidden="true">↓</span></a></div>

**Cascada is in active development.** APIs and syntax may change. [Feedback](https://github.com/geleto/cascada/issues) and contributions are welcome.
{.development-note}

</div>
</section>

<section class="why" aria-labelledby="why-title">
<div class="container">

## Why Cascada? {id="why-title"}

<div class="why-copy">

**Modern applications spend much of their time waiting** - fetching pages, calling web APIs, prompting AI models, querying databases. Operations often take seconds, even minutes.

Normally, speeding that up means running tasks at the same time by hand - tangled code juggling what overlaps and what waits, while unpredictable timing breeds race conditions and bugs that are hard to reproduce.

With Cascada, you write plain sequential code instead - no `async`, no `await`, no promises. Your logic already shows what depends on what, so Cascada runs independent operations concurrently, each waiting only for the results it needs. The results are guaranteed to be identical to sequential execution - only much faster. ([See a workflow in action ↓](#concurrency))

Orchestrate workflows with **[CascadaScript](/cascada-script/)** or generate prompts, HTML and other text with **[Cascada Template](/cascada-template/)**. Both run inside your existing JavaScript and TypeScript applications and AI agents.

</div>
</div>
</section>

<section class="feature" aria-labelledby="simple-title">
<div class="container feature-grid">
<div class="feature-copy">

## Intentionally simple {id="simple-title"}

Instantly familiar to JavaScript and Python developers.
{.lead}

Variables, functions, conditionals, loops - the building blocks you already know. [CascadaScript](/cascada-script/) keeps the syntax simple, while its engine handles the complexity of running operations concurrently.

</div>
<figure class="code-panel">
<figcaption><span><a href="/cascada-script/">CascadaScript</a></span><button class="copy-button" type="button" aria-label="Copy greeting example" hidden>Copy</button></figcaption>

```cascada {tabindex="0" aria-label="Greeting example" data-language="cascada"}
function greet(user)
  if user.isNew
    return "Welcome, " + user.name
  endif
  return "Hello, " + user.name
endfunction

for user in users
  sendEmail(user.email, greet(user))
endfor
```

</figure>
</div>
</section>

<section class="feature feature-tinted feature-reversed" aria-labelledby="concurrent-title">
<div class="container feature-grid">
<div class="feature-copy">

## Everything that can run concurrently, does {id="concurrent-title"}

Across statements, within expressions, inside function calls, at each loop iteration, across composed scripts…
{.lead}

Every operation starts as soon as its inputs are ready, waiting only when it actually depends on another result.

**Every step sees its own moment in time.** You can change a variable or property while earlier operations are still using its previous version - earlier steps keep the old one, the change runs without waiting, and future reads see the new version as soon as it settles.

**Streaming isn’t a special case.** In Cascada, any loop is stream processing - a regular `for` loop processes each item as it arrives, runs independent iterations concurrently, and assembles the results in the intended order.

</div>
{% codeExample "headphones.cas", "CascadaScript", "Concurrent product comparison example", "headphones-code" %}
</div>
</section>

<section id="concurrency" class="feature" aria-labelledby="results-title">
<div class="container feature-grid">
<div class="feature-copy">

## Concurrent execution<br> Sequential results {id="results-title"}

Operations can start and finish in any order, but Cascada assembles their outputs exactly as if the script had run sequentially. Arrays, objects and text always come out in the order you wrote them.

<div class="workflow-explanation">

The example demonstrates concurrency in three steps:

1. ### Find 4 headphones, streaming each result

   Processing starts as soon as the search returns a headphone model, while the search continues.

2. ### Fetch specs, reviews and prices, then summarize

   Fetched concurrently across headphones. Each summary waits only for its own three fetches to finish.

3. ### Return summaries in the original order

   Summaries can finish in any order. Results keep the original search order.
{.workflow-steps}

</div>
</div>
<div class="example-tabs">
<div class="example-tablist" role="tablist" aria-label="Concurrent execution example" hidden>
<button id="workflow-tab" class="example-tab" type="button" role="tab" aria-controls="workflow-panel" aria-selected="true">Workflow</button>
<button id="code-tab" class="example-tab" type="button" role="tab" aria-controls="code-panel" aria-selected="false" tabindex="-1">Code</button>
</div>
<div id="workflow-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="workflow-tab" tabindex="0">
<figure class="animation-panel">
<iframe id="concurrency-demo" src="/demos/headphones-workflow.html?embedded=1" title="Interactive demonstration: headphones processed concurrently, with results in their original order" loading="lazy" height="560"></iframe>
</figure>
</div>
<div id="code-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="code-tab" tabindex="0" hidden>
{% codeExample "headphones.cas", "CascadaScript", "Headphones workflow code" %}
</div>
</div>
</div>
</section>

<section class="feature feature-tinted feature-reversed" aria-labelledby="errors-title">
<div class="container feature-grid">
<div class="feature-copy">

## Errors flow like data {id="errors-title"}

Errors don’t stop execution. They *poison* all variables that depend on them, while independent work continues unaffected.
{.lead}

**The butterfly effect:** Poison also spreads through control flow. When an `if` condition is poisoned, neither branch runs, and everything either branch can potentially write is poisoned. **Repair early, before it spreads.**

</div>
<figure class="code-panel">
<figcaption><span><a href="/cascada-script/">CascadaScript</a></span><button class="copy-button" type="button" aria-label="Copy error recovery example" hidden>Copy</button></figcaption>

```cascada {tabindex="0" aria-label="Error recovery example" data-language="cascada"}
var user = getUser()

if user is error
  showMessage("Failed to get user: "
    + user#message)
  // Repair with a fallback
  user = { name: "Guest" }
endif
```

</figure>
</div>
</section>

<section class="feature" aria-labelledby="sequential-title">
<div class="container feature-grid">
<div class="feature-copy">

## Sequential by exception {id="sequential-title"}

Concurrency is the default, but sometimes order matters.
{.lead}

- `db!.write(data)` - Add `!` to calls that modify external state, such as database writes, to run them in order.
- `each item in items` - Process loop iterations one by one.
- `for item in items of 5` - Limit a loop to five concurrent iterations.
{.feature-list}

</div>
<figure class="code-panel">
<figcaption><span><a href="/cascada-script/">CascadaScript</a></span><button class="copy-button" type="button" aria-label="Copy sequential execution example" hidden>Copy</button></figcaption>

```cascada {tabindex="0" aria-label="Sequential execution example" data-language="cascada"}
// Mark the call side-effect with !
db!.write(data)
// The read will wait for the write
db.read(id)

// Process items one by one
each item in items
  process(item)
endeach

// Process up to 5 items concurrently
for item in items of 5
  process(item)
endfor
```

</figure>
</div>
</section>

<section class="feature feature-tinted feature-reversed" aria-labelledby="javascript-title">
<div class="container feature-grid">
<div class="feature-copy">

## Built for JavaScript<br> and TypeScript {id="javascript-title"}

Cascada works inside your existing applications, not as a replacement for JavaScript or TypeScript.

Keep your libraries, APIs, and services in JavaScript or TypeScript. Pass them - along with your data, functions, and promises - to [CascadaScript](/cascada-script/) through the `context` object, and let CascadaScript orchestrate them into concurrent workflows.

**Concurrency flows across the entire workflow** - from your own functions to reusable CascadaScript functions, imported libraries, inherited scripts, and components - following only their logical dependencies.

</div>
<figure class="code-panel">
<figcaption><span>JavaScript</span><button class="copy-button" type="button" aria-label="Copy JavaScript integration example" hidden>Copy</button></figcaption>

```javascript {tabindex="0" aria-label="JavaScript integration example" data-language="javascript"}
import * as cascada from 'cascada-engine';

// Place your data, API and helpers
// in the context object
const context = {
  topic: 'electric cars',
  // Your functions:
  searchWeb, getReviews, summarize
};

const env = new cascada.AsyncEnvironment();

// Run the script with the context object
const result = await env.renderScriptString(`
  var pages = searchWeb(topic)
  var reviews = getReviews(topic)
  return summarize(pages, reviews)
`, context);
```

</figure>
</div>
</section>

<section class="feature" aria-labelledby="templates-title">
<div class="container feature-grid">
<div class="feature-copy">

## Templates that<br> run concurrently {id="templates-title"}

**[Cascada Template](/cascada-template/)** brings the same engine to templates, using the popular Nunjucks syntax. Create AI prompts, HTML, emails, and more using familiar expressions, macros, conditionals, and loops.

Just like [CascadaScript](/cascada-script/), **everything that can run concurrently, does** - even inside templates. Independent operations run in parallel, while the final output is assembled in the order you wrote it.

</div>
{% raw %}
<figure class="code-panel">
<figcaption><span><a href="/cascada-template/">Cascada Template</a></span><button class="copy-button" type="button" aria-label="Copy template example" hidden>Copy</button></figcaption>

```template {tabindex="0" aria-label="Research brief template example" data-language="template"}
Write a research brief on {{ topic }}:

{% set urls = searchWeb(topic) %}
{% for url in urls %}
- {{ summarize(fetchPage(url)) }}
{% endfor %}
```

</figure>
{% endraw %}
</div>
</section>
<section id="casai" class="feature feature-tinted feature-reversed" aria-labelledby="casai-title">
<div class="container feature-grid">
<div class="feature-copy">

## Casai - Cascada for AI workflows {id="casai-title"}

Build AI agents and workflows with [Casai](https://casai.run), a TypeScript library built on Cascada and the [Vercel AI SDK](https://ai-sdk.dev/docs/introduction), with all of Cascada’s concurrency features.
{.lead}

Compose model calls, tools, and structured outputs into reusable components. Define your workflows in [CascadaScript](/cascada-script/) and your prompts in [Cascada templates](/cascada-template/) - real control flow instead of wiring loops, conditionals, and fan-out through graph APIs.

The same headphones example shown above, now with [Casai](https://casai.run) components. Explore the components, orchestration code, and workflow in motion.

One agent streams headphone suggestions. Your product APIs fetch specs, reviews and prices, and another agent summarizes each model. Shared configuration gives both agents the same model.

[Explore Casai <span aria-hidden="true">→</span>](https://casai.run)

</div>
<div class="example-tabs casai-examples">
<div class="example-tablist" role="tablist" aria-label="Casai headphones example" hidden>
<button id="casai-components-tab" class="example-tab" type="button" role="tab" aria-controls="casai-components-panel" aria-selected="true">Components</button>
<button id="casai-orchestration-tab" class="example-tab" type="button" role="tab" aria-controls="casai-orchestration-panel" aria-selected="false" tabindex="-1">Orchestration</button>
<button id="casai-workflow-tab" class="example-tab" type="button" role="tab" aria-controls="casai-workflow-panel" aria-selected="false" tabindex="-1">Workflow</button>
</div>
<div id="casai-components-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="casai-components-tab" tabindex="0">
{% codeExample "headphones.ts", "TypeScript · headphones.ts", "Casai components example", "casai-components-code" %}
</div>
<div id="casai-orchestration-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="casai-orchestration-tab" tabindex="0" hidden>
{% codeExample "headphones.cas", "CascadaScript · headphones.cas", "Casai orchestration example" %}
</div>
<div id="casai-workflow-panel" class="example-tabpanel" role="tabpanel" aria-labelledby="casai-workflow-tab" tabindex="0" hidden>
<figure class="animation-panel">
<iframe id="casai-demo" src="/demos/headphones-workflow.html?embedded=1" title="Casai headphones workflow: concurrent processing with ordered results" loading="lazy" height="560"></iframe>
</figure>
</div>
</div>
</div>
</section>

<section id="get-started" class="feature" aria-labelledby="start-title">
<div class="container feature-grid">
<div class="feature-copy">

## Build your first workflow {id="start-title"}

Start with a script and the functions you already use.
{.lead}

Install Cascada, then pass your functions and data to a script.

```sh {tabindex="0" aria-label="Install Cascada"}
npm install cascada-engine
```

Fetch a user's profile and posts concurrently, then combine the results. This example uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/), a public demo API. Replace the helper with your own API calls when you're ready.

<div class="home-actions"><a class="home-button" href="/posts/cascada-script-intro/">Read the tutorial <span aria-hidden="true">→</span></a><a href="/cascada-script/">CascadaScript docs <span aria-hidden="true">→</span></a><a href="https://github.com/geleto/cascada">GitHub <span aria-hidden="true">↗</span></a></div>

</div>

{% codeExample "cascada-start.ts", "TypeScript · your first workflow", "Cascada getting started example", "cascada-start-code" %}

</div>
</section>
