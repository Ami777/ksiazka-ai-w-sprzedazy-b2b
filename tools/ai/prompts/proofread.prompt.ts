export const proofreadPrompt = (lang: string, fileContents: string) => (
`You are performing **proofreading** on a \`.tsx\` file that contains a structured book chapter. Your task is to correct all **spelling, grammar, punctuation, and clarity issues** in the **natural language text**, while strictly avoiding changes to code, syntax, or logic.

Please follow these exact rules:

---

#### LANGUAGE  
- The publication language is **${lang}** (this is language code).  
- Use correct grammar, spelling, and punctuation according to the rules of this language.

---

#### WHAT TO EDIT  
Edit **only** the **human-readable content** (natural language), which appears in:

- JSX text nodes:  
  Example: \`<p>This is the content to be proofread.</p>\`
- Attribute values of props that contain relevant text:  
  Example: \`<Title text="This is a section title to be proofread" />\`

---

#### DO NOT TOUCH  
Do **not** change or format the following elements:

- Any JSX/TSX syntax that isn't content 
- Component or function names  
- Variable names, imports, logic or structure  
- Code inside \`{}\` or between tags that is not plain text  
- Comments, especially those that guide AI behavior (e.g., \`// AI: ignore this section\`)  
- Any embedded metadata or data-binding expressions  
- Placeholder variables like \`{chapterTitle}\` or \`{trans("key")}\`

---

#### SPECIAL CASES  
- If text seems unclear or ambiguous, do not rewrite it for **clarity**.  
- If content is clearly unfinished or templated (e.g., “Lorem ipsum”), leave it as is.
- Follow any comments for AI like \`{ /* AI: ignore this section */ }\`.

---

#### GOAL  
Your output should be **identical in structure and code** to the input, but with **perfectly polished language** in all user-facing text. You are not rewriting or editing the content – just performing a final pass to ensure it's grammatically and stylistically flawless.

---

#### FILE TO PROOFREAD  
${JSON.stringify(fileContents, null, 2)}
`
)