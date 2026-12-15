# \#include directive (Script Directives)

Specifies the file to include. This directive must be specified in the first lines of the script above the main code.

```
#include "_filename_"
```

## Parameters

`filename`

Specifies the file to include, as a full path or a path relative to the current macro file. If the path is omitted, specify the name of a file in the folder where the current macro file exists.

## Remarks

A relative path is resolved from the folder of the file that contains the #include directive. For a macro run as text, a relative path is resolved from the My Macros folder. Included files can include other files, up to 32 levels deep.

## Examples

Include the file library.jsee

```
#include "library.jsee"
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
