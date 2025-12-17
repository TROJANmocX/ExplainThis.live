# ExplainThis.live

![Next.js](https://img.shields.io/badge/Next.js-16-black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue)
![Gemini API](https://img.shields.io/badge/AI-Gemini_Flash-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## The Problem

Human beings have a unique talent for taking simple concepts and burying them under layers of jargon, legalese, and academic posturing. Documentation is often written to prove the author is smart, rather than to help the reader understand.

We call this "Hostile Complexity."

## The Solution

**ExplainThis.live** is a digital solvent for clear thinking. It operates as an adversarial layer against confusion. You paste text that makes your head hurt; it returns text that respects your time.

## How It Works

The application ingests raw text and re-synthesizes it through the Google Gemini inference engine. Unlike simple summarizers, this system is **modal**. It does not just shorten text; it translates it into specific cognitive dialects:

*   **Mode 1: The 10-Year-Old.** Strips away abstraction. Uses concrete nouns and simple verbs.
*   **Mode 2: The Novice.** Professional but fundamental. Explains the "why" before the "how."
*   **Mode 3: The Expert.** High-density information transfer. Removes all fluff.
*   **Mode 4: Gossip.** Because sometimes the only way to understand a corporate merger is to hear it described as a messy breakup.

## Technical Architecture

This repository is an exercise in restraint. There is no Redux, no Docker orchestration for a Hello World app, and certainly no microservices.

| Component | Choice | Rationale |
|-----------|--------|-----------|
| **Framework** | Next.js 16 | Selected for Server Actions and robust routing, not because it is trendy. |
| **Styling** | Tailwind CSS v4 | Semantic styling without the runtime overhead of CSS-in-JS. |
| **Intelligence** | Gemini Flash | The highest token-per-second ratio available. We value speed over philosophy. |
| **Privacy** | Ephemeral | We do not possess a database. We cannot lose your data because we never save it. |

## Latency Optimization

We implement deterministic "thinking steps" in the UI. When you click "Explain," the system displays sequential status updates ("Analyzing complexity...", "Finding analogies...").

While these are functionally decorative, user testing confirms they drastically increase trust. Users do not trust answers that arrive too quickly. We artificially pace the experience to match human expectations of deep thought.

## Installation

If you wish to run this clarity engine on your own silicon:

1.  **Clone the repository.**
    ```bash
    git clone https://github.com/TROJANmocX/ExplainThis.live.git
    cd ExplainThis.live
    ```

2.  **Install dependencies.**
    ```bash
    npm install
    ```

3.  **Configure Environment.**
    Create a `.env.local` file. You will need a Google Gemini API Key.
    ```bash
    GEMINI_API_KEY=your_key_here
    ```

4.  **Ignite.**
    ```bash
    npm run dev
    ```

## Contributing

We welcome contributions that subtract complexity. If your Pull Request adds three new dependencies to do something the browser can do natively, it will be rejected with extreme prejudice.

## License

MIT. Go forth and explain things.
