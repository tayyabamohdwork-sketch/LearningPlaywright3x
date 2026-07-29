# Prompt Template for Concept Explanations

Use this prompt to ask me to explain any technical concept and save it as a `.md` file in `IQ_notes/`.

---

**Prompt:**

```
Please explain the difference between <CONCEPT_A>, <CONCEPT_B>, and <CONCEPT_C> 
using the example file at <FILE_PATH> in a table view, 
and save it as <FILE_NAME>_IQ.md in the IQ_notes folder.
```

---

**Example from our session:**

```
Please explain the difference between source code, bytecode, and binary code 
with this example c:\Users\mohdt\OneDrive\Documents\LearningPlayright3X\01_chapter_javascript\01_HelloWorld.js 
in the table view and also save this as the source_code_bytecode_binary_IQ.md
```

---

**What you'll get:** A markdown file with a `## Comparison Table` (Aspect | A | B | C format) and a flow diagram section, saved to `IQ_notes/<FILE_NAME>_IQ.md`.

> Explain [YOUR_CONCEPT] in a table view with clear comparison columns.
Use a simple code/file example to walk through each layer.
Save it as a `.md` file inside the `IQ_Notes` folder.
Follow the same visual style as `Source_Code_ByteCODE_Binary_IQ.md`:
- breakdown table
- example walkthrough
- pipeline diagram
- TL;DR