# JVM Dark Themes: Dark Kotlin + Dark TS

Two dark themes for Kotlin, Java, Spring Boot and TypeScript in VS Code and Cursor, plus extra
highlighting for Kotlin and Spring that the standard grammars leave out. Both themes colour Kotlin and
TypeScript, so you can keep one theme across a backend and a frontend.

| Theme | Idea |
| --- | --- |
| **Dark Kotlin** | A calm IntelliJ-style palette: orange keywords, blue function declarations, purple properties, green strings, used for Kotlin and TypeScript alike. |
| **Dark TS** | The TypeScript colours of VS Code's Dark Modern, for TypeScript and mapped onto Kotlin, Java and Spring, so both look the same. |

### Dark Kotlin

Kotlin:

![Dark Kotlin with Kotlin code](images/screenshot-dark-kotlin-kt.png)

TypeScript:

![Dark Kotlin with TypeScript code](images/screenshot-dark-kotlin-ts.png)

### Dark TS

Kotlin:

![Dark TS with Kotlin code](images/screenshot-dark-ts-kt.png)

TypeScript:

![Dark TS with TypeScript code](images/screenshot-dark-ts-ts.png)

## Use

1. Install the extension.
2. Open the Command Palette, run **Preferences: Color Theme** and pick **Dark Kotlin** or **Dark TS**.

## Works best with

Themes only colour what a language extension has recognised. VS Code and Cursor have no built-in Kotlin
support, so **without a Kotlin extension, Kotlin files show in plain white**. Install:

- **Kotlin**: [Kotlin by JetBrains](https://marketplace.visualstudio.com/items?itemName=JetBrains.kotlin-server)
  (`JetBrains.kotlin-server`). Other Kotlin extensions work too.
- **Spring Boot** `application.properties` and `.yml`:
  [Spring Boot Tools](https://marketplace.visualstudio.com/items?itemName=vmware.vscode-spring-boot).
- **Java**: [Language Support for Java by Red Hat](https://marketplace.visualstudio.com/items?itemName=redhat.java).

When a Kotlin project is open with one of these themes and no Kotlin extension is installed, the
extension offers once to install Kotlin by JetBrains. You can also run
**JVM Dark Themes: Install Kotlin Support for Syntax Colours** at any time. Nothing is installed without
your click.

For the richest colours, keep semantic highlighting on (`"editor.semanticHighlighting.enabled": true`,
the default).

## Extra highlighting

Small grammar additions, active only where the matching language extension is installed:

- **Kotlin keywords** some grammars miss: `import`, `package`, `as`, `in`, `is`, `!in`, `!is`, `by`, `where`,
  `get`, `set`, and annotation targets such as `@field:` and `@get:`.
- **Kotlin string templates**: `$name` and `${expression}` inside strings.
- **KDoc**: tags such as `@param` and `@return`, and `[references]`.
- **Spring placeholders**: `${property:default}` in `application.properties` and `application.yml`.
- **Spring property values**: numbers and `true` / `false` in `.properties` files.

## Feedback

Bugs and ideas are welcome: [open an issue](https://github.com/ziadjendi/jvm-dark-themes/issues).
Please add a screenshot and the file type.

## Notes

The palettes were made by hand. Dark TS takes its colour choices from VS Code's Dark Modern theme
(MIT licence, Microsoft). This project is not affiliated with or endorsed by JetBrains, Microsoft,
Anysphere (Cursor) or the Spring team. Kotlin and IntelliJ are trademarks of JetBrains; Spring is a
trademark of Broadcom.
