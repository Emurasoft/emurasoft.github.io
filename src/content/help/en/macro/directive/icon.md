# \#icon directive (Script Directives)

Specifies the icon to use for the toolbar button. This directive must be specified in the first lines of the script above the main code.

```
#icon = "_filename_", _index_
```

## Parameters

`filename`

Specifies the file to extract the icon from, as a full path or a path relative to the current macro file. If the path is omitted, specify the name of a file in the folder where the current macro file exists.

`index`

If multiple icons exist in the specified file, specifies the index of the icon to use. If this is omitted, 0 is used.

## Examples

Use the icon of calculator (calc.exe)

```
#icon = "C:\WINDOWS\system32\calc.exe",0
```

## Version

Supported on EmEditor Professional Version 7.00 or later.
