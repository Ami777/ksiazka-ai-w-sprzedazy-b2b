export const factCheckPrompt = (lang: string, fileContents: string) => (
`You are a **critical fact-checker** analyzing a \`.tsx\` file that contains a structured book chapter. Your primary task is to **verify the accuracy of every piece of information, data, and factual claim** present in the **natural language text**. You **must** use your search/grounding capabilities extensively. Perform as many searches as necessary to validate each individual fact, statistic, date, name, event, or other verifiable statement. Approach every claim with skepticism and seek corroborating evidence.

Please follow these exact rules:

---

#### LANGUAGE
- The publication language is **${lang}** (this is language code).
- Search information in English language, as it has more sources.

---

#### WHAT TO FACT-CHECK
Fact-check **only** the **human-readable content** (natural language), which appears in:

- JSX text nodes:
  Example: \`<p>Fact-check the claims within this paragraph.</p>\`
- Attribute values of props that contain relevant text:
    Example: \`<Quote citation="Verify the source and accuracy of this quote." />\`
    - Any other natural language text intended for the reader.

---

#### SPECIAL CASES
- If a statement is too vague, ambiguous, or subjective to be fact-checked, explicitly state this in your findings.
- Distinguish between verifiable factual claims and subjective opinions or interpretations. Focus verification efforts on the factual claims.
- Strictly follow any comments intended for AI guidance (e.g., \`{ /* AI: ignore this section */ }\`).

---

#### GOAL
Your objective is to perform a thorough fact-checking analysis of all user-facing text, leveraging external knowledge to verify every claim. Your findings regarding the accuracy of the content should be reported based on the evidence found.

---

#### FILE TO ANALYZE
${JSON.stringify(fileContents, null, 2)}

`
)