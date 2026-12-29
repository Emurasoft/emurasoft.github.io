# Use the Same Code in Many Macros (Tutorial)

If several macros use the same functions, write the functions in one file, and include the file.

Save this file as `library.js`:

```javascript
function putQuotes( str ) {
	return "\"" + str + "\"";
}
```

Save this macro in the same folder:

```javascript
#include "library.js"
document.selection.Text = putQuotes( document.selection.Text );
```

The [`#include` directive](../directive/include) must be at the top of the macro.

You can also include a JavaScript library from the Internet. Many libraries need the V8 engine:

```javascript
#language = "V8"
#include "library.min.js"
```

A library that uses `import`, or that needs Node.js, does not work. Include only the libraries that you trust.

To send a macro and its files to other people, see [Share a Macro with Others (Tutorial)](tutorial_share).
