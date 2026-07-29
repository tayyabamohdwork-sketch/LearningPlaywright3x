# JavaScript Keywords — Reference Guide

## What is a Keyword?

A **keyword** is a reserved word in JavaScript that has a special built-in meaning to the language. Keywords are part of the language syntax — they cannot be used as identifiers (variable names, function names, labels, etc.) because the JavaScript engine interprets them as language instructions.

---

## Comparison Table

| Category | Keywords | What they do |
|---|---|---|
| **Variable Declaration** | `var`, `let`, `const` | Declare variables with different scoping rules |
| **Control Flow (Conditional)** | `if`, `else`, `switch`, `case`, `default` | Branch execution based on conditions |
| **Looping** | `for`, `while`, `do` | Repeat execution of a block of code |
| **Control Flow (Jump)** | `break`, `continue`, `return` | Alter loop or function execution flow |
| **Functions** | `function`, `return`, `async`, `await`, `yield` | Define and control functions / generators / promises |
| **Error Handling** | `try`, `catch`, `finally`, `throw` | Handle runtime errors gracefully |
| **Object / Class** | `class`, `extends`, `super`, `new`, `this`, `instanceof`, `delete`, `in` | Work with objects, classes, and prototypes |
| **Module System** | `import`, `export`, `default`, `from`, `as` | Split code across files (ES Modules) |
| **Operators (keyword-form)** | `typeof`, `void`, `delete`, `instanceof`, `in`, `new` | Operators that look like keywords |
| **Boolean & Null Literals** | `true`, `false`, `null`, `undefined` | Special literal values |
| **Debugging** | `debugger` | Invokes the debugger if available |
| **Other** | `this`, `with`, `yield`, `await`, `async`, `get`, `set` | Misc language features |

---

## Full Alphabetical List (ES2022+)

```
async      await      break      case       catch      class
const      continue   default    delete     do         else
export     extends    false      finally    for        function
if         import     in         instanceof let        new
null       of         return     super      switch     this
throw      true       try        typeof     var        void
while      with       yield
```

---

## Reserved for Future Use (Strict Mode)

These were reserved for potential future use and cannot be used as identifiers in strict mode:

```
implements   interface   package   private   protected   public   static
```

(Note: `let`, `yield`, `await` were originally in this list but were promoted to actual keywords.)

---

## TL;DR

- **Keywords** = reserved words the language uses as instructions — you can't use them as variable/function names.
- Group them by **purpose**: declaration, control flow, loops, error handling, classes, modules, operators.
- ES6+ added `let`, `const`, `class`, `import`, `export`, `async`, `await` — keep the list handy.
- Trying to use a keyword as a variable name → `SyntaxError: Unexpected token`.

## Example

```javascript
// ❌ Invalid — keyword used as identifier
// let return = 5;

// ✅ Valid — keywords used as intended
let count = 5;
if (count > 0) {
  console.log(count);
}
```
