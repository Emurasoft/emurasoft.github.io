# \#async directive (Script Directives)

Specifies whether the macro should be run asynchronously (as a separate thread). This directive must be specified in the first lines of the script above the main code.

```
#async = "off" (or "on")
```

## Parameters

"off" (or "on")

If "off" is specified, the macro will not be run asynchronously; otherwise, it will be run asynchronously. The default depends on the way a macro is run. If a macro is run at a specified event, the default is off. If a macro is run by the Snippets plug-in, it is always run synchronously. Otherwise, the default is specified in the [**Options** page](../../dlg/macro_customize/options/index) of the **Customize Macros** dialog box.

## Remarks

This directive is ignored in a V8 macro, in a file included by the [#include](include) directive, in a macro run as text by the [`ExecuteMacro` method](../editor/editor_executemacro) with eeRunText, and when the macro is run with eeMacroSyncOnly.

## Examples

Do not run the macro asynchronously.

```
#async = "off"
```

## Version

Supported on EmEditor Professional Version 20.8 or later.
