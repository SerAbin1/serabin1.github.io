# Expressive Code Reference

Cheatsheet for annotating code blocks in blog posts (`src/content/blog/*.mdx`).

**Config note:** word wrap is enabled globally by default (`defaultProps.wrap: true` in `astro.config.mjs`). Add `wrap=false` to a code fence to disable it for a block that should scroll horizontally.

Each section below shows the Markdown source to copy. Paste it into an `.mdx` blog post to see the rendered result.

---

## 1. Title + line highlights

Highlight single lines, ranges, or a mix:

````md
```python title="press_button.py" {2-4}
def press_button(display, button):
    if "*" in button:
        return str(int(display) * int(button))
    return display
```
````

Other line selectors:

- Single line: `{4}`
- Multiple lines: `{1, 4, 7-8}`
- Mix: `{1, 4, 7-8}`

---

## 2. Inserted / deleted lines (colored semantic markers)

Use `ins={...}` for green inserted lines, `del={...}` for red deleted lines, and plain `{...}` for neutral highlights.

````md
```js title="markers.js" del={2} ins={3-4} {6}
function demo() {
  console.log("deleted line")
  console.log("inserted line 1")
  console.log("inserted line 2")

  return "neutral highlighted line"
}
```
````

### Labels on line markers

Add `"label":` before the line number/range to render a label badge:

````md
```jsx title="labels.jsx" {"A":5} del={"B":7-8} ins={"C":10-12}

```
````

---

## 3. Inline text highlighting

Mark specific text inside lines rather than whole lines. Wrap search strings in quotes; use `ins=` / `del=` for colored markers.

````md
```js "return true;" ins="inserted" del="deleted"
function check(value) {
  if (value) return true; // inserted
  return false; // deleted
}
```
````

Regex matching is also supported:

````md
```js /console.log(.*)/
console.log("highlighted");
```
````

---

## 4. Diff blocks

### Diff with syntax highlighting preserved

Use `diff` plus `lang="..."`:

````md
```diff lang="js" title="fix.js"
 function pressButton(display, button) {
-  return display + button
+  return display + button if len(display + button) < 5 else display
 }
```
````

### Plain diff

````md
```diff
 unchanged line
-old line
+new line
```
````

Expressive Code automatically detects real unified diffs (`---`, `+++`, `@@`) and leaves them unmodified.

---

## 5. Terminal frames

Shell-like languages (`bash`, `sh`, `zsh`, `console`, `shell`, `powershell`, etc.) get a terminal window frame automatically:

````md
```bash title="Terminal"
npm run dev
```
````

Use `frame="terminal"` to force a terminal frame on another language, or `frame="none"` to remove the frame/title bar:

````md
```python frame="none"
print("no frame")
```
````

---

## 6. Word wrap

Enabled for all code blocks by default (see `defaultProps` in `astro.config.mjs`).

Disable per block with `wrap=false`:

````md
```python wrap=false
long_line = "this block will scroll horizontally instead of wrapping"
```
````

Related meta options:

- `preserveIndent=false` — wrapped continuation lines start at column 1 instead of matching indentation.
- `hangingIndent=2` — adjust the indentation column of wrapped lines.

---

## 7. Line numbers

Line numbers are enabled for every code block by default via `@expressive-code/plugin-line-numbers`.

Disable per block with `showLineNumbers=false`:

````md
```python showLineNumbers=false
print("no line numbers here")
```
````

Start counting from a different number with `startLineNumber`:

````md
```python startLineNumber=10
print("starts at line 10")
```
````

---

## 8. Copy button

Every code block gets Expressive Code's copy button automatically.

---

## Optional features (not installed yet)

These require extra plugins to be added to the project:

- **Collapsible sections** — `@expressive-code/plugin-collapsible-sections`

  ````md
  ```js collapse={1-5, 12-14}
  // collapsed boilerplate
  ```
  ````
