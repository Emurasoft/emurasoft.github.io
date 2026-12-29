# EE\_HELP

Displays the specified page of the Help. You can send this message explicitly or
by using the [Editor\_Help](../macro/editor_help) inline function.

```cpp
EE_HELP
wParam = 0
(LPCWSTR)lParam = szPageURL
```

## Parameters

`szPageURL`

Specifies the path of the Help page, relative to the top of the Help, for example `plugin/index.html`. A full URL cannot be used. If this parameter is NULL, the first page of the Help is displayed.

## Return Values

Return value is not used.

## Version

Supported on EmEditor Version 7.00 or later.
