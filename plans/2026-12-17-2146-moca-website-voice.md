# Cortex website: a Creative Lab’s perspective

**For review · 17 December 2026 · Implementation awaits approval**

The homepage should tell visitors what Cortex can do for their work. About should answer the more unusual question: **Why did a museum build memory for AI agents?** Keep the existing layout, artwork, and developer resources. Use “we” for MOCA’s experience and “you” when describing what someone can do with Cortex.

## 1. Homepage: give people a way in

Suggested hero:

> **Memory for AI agents.**
>
> We built Cortex for our archive at the Museum of Crypto Art. Connect your own notes and documents so your agent can pick up yesterday’s research in a new conversation and point you back to the passages it used.
>
> Copy the setup prompt from [cortexskills.org](https://cortexskills.org) and paste it into your coding agent.

Keep the open-source and Apache-2.0 label, **Get Cortex on GitHub**, and **Ask Cortex**. The link replaces the two commands in the hero. The Skills page offers a prompt to copy; a compatible agent handles setup. The manual commands already appear in How It Works.

Use the next three cards to put familiar questions to the reader: *Where did we leave off? Where did that detail come from? What changed since then?* Answer each in a sentence. Use the existing strip below them for a working example:

> Cortex powers [The MOCA Library](https://museumofcryptoart.com/library). Try asking, “Which artists shaped the early cryptoart movement?”

The Library offers that question today. Keep it distinct from Ask Cortex, which answers questions about the product. Carry the simpler language through the opening FAQ and closing invitation. Leave the technical walkthrough in place.

## 2. About: tell the story in MOCA’s voice

Replace the repeated homepage headline and architecture summary with an opening like this:

> **Why a museum built Cortex**
>
> We’re the Museum of Crypto Art (MOCA). Over the years, we’ve grown into a Creative Lab building at the intersection of art and technology.
>
> Where was a work first shown? How did the artist describe it at the time? We started The Library to help people explore questions like these across years of writing about crypto art.
>
> When we began researching our archive with AI agents, starting a new conversation or switching models often meant piecing the same story together again. We built Cortex so we could pick up where we left off, with the sources still close at hand.

Use the existing quote panel for a promise from Maxwell Cohen’s [April 2025 announcement for MOCA](https://museumofcrypto.substack.com/p/moca-proudly-introduces-the-library):

> “We will ensure that sources of information are communicated as clearly as the information itself.”

Give the four values a practical focus: **Credit the source. Keep disagreements visible. Carry corrections forward. Let people run their own archive.** Use the later origin section to explain why we released Cortex as open source and link to the live Library. Preserve the museum and project names.

Keep the four milestones and their source links. Introduce The Library in April 2025, explain why we began building Cortex later that year, describe the July 2026 public launch, then illustrate the December rebuild with a hypothetical example:

> **December 2026 · Cortex v2**
>
> Suppose an exhibition catalogue and an artist’s notes give different dates for the same work. With Cortex v2, you can compare both accounts and trace each date to its source. Once you record a correction, your agent can use it next time and show you why the date changed.

Give each FAQ a separate job: who built Cortex, why the museum needed it, and how people can run their own copy. Drop the corporate hierarchy language and unsubstantiated size and demand claims. Keep the GitHub link for readers who want the engineering details.

## 3. Make the description consistent

- Footer and short MOCA descriptions: **“MOCA (Museum of Crypto Art) is a Creative Lab building at the intersection of art and technology. We built Cortex for our archive and made it open source so you can use it with yours.”**
- Align home and About search descriptions, social previews, and the short summary in `public/llms.txt`. Keep the Museum of Crypto Art’s proper name, publisher credit, and valid Schema.org types. Use a creator credit for the software in place of an implied corporate hierarchy in structured data.
- Keep Features, Apps, comparisons, and the Cortex app unchanged.

## 4. Ask Cortex: put Chat first on `/ask`

- Show **Chat | Deep Research**, with **Chat** selected on page load and whenever someone starts a new chat. Keep a manual choice of Deep Research active for follow-up questions in that conversation.
- Introduce the modes in the same order: “Start with Chat for a quick answer. Switch to Deep Research for questions that span several sources.” Check that the input hint and any message shown during a long wait match the selected mode. The current 12-second notice always says Deep Research.
- The full page and floating widget share a composer and chat logic. Scope the new order and default to `/ask`. Leave the widget’s order and default intact. Opening the page from the widget should still show the active conversation, with Chat selected for the next question.
- Verify typed questions and suggested prompts use Chat by default, switching modes changes how the next request runs, and starting a new chat restores Chat on mobile and desktop. Preserve saved conversations, streaming, and citations.

## Evidence and review checks

The [Cortex app README](https://github.com/mocaOS/cortex-app/blob/v2.0.1/README.md#built-by-moca) describes the archive, lost context across sessions, and why MOCA shared the project. The [v2.0.1 release notes](https://github.com/mocaOS/cortex-app/blob/v2.0.1/apps/docs/pages/changelog.mdx) document more precise references to passages and improvements when evidence is missing. The [record model](https://github.com/mocaOS/cortex-app/blob/v2.0.1/apps/docs/pages/concepts/approval-and-standing.mdx) supports showing competing accounts. The example leaves the judgment to the person reviewing the sources.

After approval, check the new wording against those sources, verify links and keyboard navigation on desktop and mobile, inspect social previews and structured data, and run lint and the production build. A first-time reader should be able to explain what Cortex remembers, why MOCA built it, and how to get started.
