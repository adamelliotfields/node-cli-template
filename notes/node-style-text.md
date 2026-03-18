# `util.styleText(format, text[, options])`

- `format` {string | Array} A text format or an Array of text formats defined in `util.inspect.colors`.
- `text` {string} The text to to be formatted.
- `options` {Object}
  * `validateStream` {boolean} When true, `stream` is checked to see if it can handle colors. **Default:** `true`.
  * `stream` {Stream} A stream that will be validated if it can be colored. **Default:** `process.stdout`.

This function returns a formatted text considering the `format` passed for printing in a terminal. It is aware of the terminal's capabilities and acts according to the configuration set via `NO_COLOR`, `NODE_DISABLE_COLORS` and `FORCE_COLOR` environment variables.

```ts
import { styleText } from 'node:util'
import { stderr } from 'node:process'

const successMessage = styleText('green', 'Success!')
console.log(successMessage)

const errorMessage = styleText(
  'red',
  'Error! Error!',
  // Validate if process.stderr has TTY
  { stream: stderr }
)
console.error(errorMessage)
```

`util.inspect.colors` also provides text formats such as `italic`, and `underline` and you can combine both:

```ts
console.log(
  util.styleText(['underline', 'italic'], 'My italic underlined message')
)
```

When passing an array of formats, the order of the format applied is left to right so the following style might overwrite the previous one.

```ts
console.log(
  util.styleText(['red', 'green'], 'text') // green
)
```

The special format value `none` applies no additional styling to the text.
