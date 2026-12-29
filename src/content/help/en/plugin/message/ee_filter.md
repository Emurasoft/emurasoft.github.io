# EE\_FILTER

Filters the document with the specified string and settings. You can send this message explicitly or use
the [Editor\_Filter](../macro/editor_filter) inline function.

```cpp
EE_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = 0;
```

## Parameters

`pFilterInfo`

Pointer to the [FILTER\_INFO\_EX](../structure/filter_info_ex) structure.

## Return Value

The return value is the number of the lines that match the filter. If no filter remains, for example because the specified string is an empty string and none of FLAG\_FIND\_BOOKMARKED\_ONLY, FLAG\_FIND\_UNBOOKMARKED\_ONLY, FLAG\_FIND\_MATCH\_NL, and FLAG\_FIND\_WHOLE\_STRING is specified, the return value is -1. The return value is also -1 if an error occurs, such as a syntax error of the regular expression. If FLAG\_FIND\_CONTINUE is specified, the return value is 0.

## Version

Supported on EmEditor Professional Version 14.7 or later.
