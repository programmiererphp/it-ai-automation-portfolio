# Oleg Khutoryansky · IT portfolio

[Portfolio](https://programmiererphp.github.io/it-ai-automation-portfolio/) · [CatalogPilot](https://programmiererphp.github.io/it-ai-automation-portfolio/catalog/) · [KlarMarge](https://programmiererphp.github.io/it-ai-automation-portfolio/commerce/) · [Fachartikel](https://programmiererphp.github.io/it-ai-automation-portfolio/article.html)

![Portfolio · OLEG-PORTFOLIO-V1](media/portfolio.jpg)

German and English portfolio of applied software projects. Built for static hosting at a domain root or a GitHub Pages repository path. Publish this directory from main, root. For local testing, serve the directory over HTTP (e.g. python -m http.server). Opening the portfolio directly from disk will prevent JSON loading.

## Social Apps

Browser games that give people something to do together before they decide whether to meet in person:

- **[Two for the Road](https://two-for-the-road.ai.studio/)** · Short two-player postcard games. In *The €5 Conspiracy*, players pick a small outing in Göttingen and compare their choices.
- **[LineMates](https://linemates.ai.studio/)** · A cooperative drawing game for adults. Players draw secret words along dotted paths and solve the pictures together.

- **[Throwback](https://throwback-1.ai.studio/)** · A playable storytelling demo with four rounds and fictional partners. Try guessing how a story ends or imagining a different life. No sign-in or live matching in this showcase.
- **[Emoji Code](https://emoji-code-geschlossener-pilot.ai.studio/)** · Decode emoji clues, compare secret choices and create a mini-adventure. Four rounds, solo or two players on one device. No sign-in or live matching.
- **[Everyday Adventures](https://everyday-adventures-663424522262.us-west1.run.app/)** · Turn an ordinary walk into an absurd little mission. Try a fictional companion or share one device, and collect completed missions in a journal. No sign-in or live matching.
- **[Good Feelings](https://good-feelings.ai.studio/)** · Choose fictional responses to conversation cards and build a card house together. The public demo is shared-device only, with no accounts or storage.
- **[Truth & Fiction](https://truth-fiction-663424522262.us-west1.run.app/)** · Spot the bluff in fictional stories. Try a playable round without sign-in or live matching.
- **[Our Soundtrack](https://our-soundtrack-663424522262.us-west1.run.app/)** · Pick tracks from a fictional catalogue, drop clues and compare your choices. Play with a demo partner or share one device. No sign-in or live matching.

## Projects
Append a trusted object to PROJECTS.json with unique id, name, category and description as [German, English], tech as string array, featured boolean, image and url. An optional source URL adds a source link. Use relative paths for internal files. Review external demos before updating the catalog. No build step.

## Demos
catalog/index.html and commerce/index.html are independent compiled single-file React applications made in Google AI Studio. They also work offline. Editable snapshots are in media as source ZIPs. Dependency versions are not locked. The original Studio builds were tested, the reconstructed source packages were not rebuilt separately. PROMPTS.md records build instructions. No cloud API keys required. Optional browser AI depends on local model availability. Only use synthetic data.
- Import media/check.csv into KlarMarge. Expect €2,700 net sales, €1,050 contribution, 9.0 net ROAS, €20 CAC, 10% conversion.
- Run CatalogPilot cleanup. Expect unresolved identifier errors to block approval. Load a clean reference to try export. Integrations are illustrative.
- The article uses de.html and en.html as fragments. Screenshots are actual app views, with identifiers in PROJECTS.json.

## Fachartikel / Articles
- [Multichannel marketing](marketing.html)
- [n8n and B2B sales](n8n.html)
- [Manufacturing](produktion.html)
- [Hotel distribution](hotel.html)

Each page uses series.js and the two corresponding fragments in articles/. Calculations are illustrative and run locally.
