# EE\_GET\_FILTER

Retrieves the filter strings and settings for the current document. You can send this message explicitly or use
the [Editor\_GetFilter](../macro/editor_getfilter) inline function.

```cpp
EE_GET_FILTER
wParam = (WPARAM) (FILTER_INFO_EX*) pFilterInfo;
lParam = (LPARAM)(int)iFilter;
```

## Parameters

`pFilterInfo`

Pointer to the [FILTER\_INFO\_EX](../structure/filter_info_ex) structure. The `cbSize` member must be set to `sizeof(FILTER_INFO_EX)`.

`iFilter`

Specifies the index of the filter whose string and settings you want to retrieve, or -1 to get the number of filters.

## Return Value

The return value
is TRUE if the iFilter is 0 or larger and the message was successful. The return value is the number of filters if the iFilter is -1. This number includes filters that are not applied, such as a filter whose string remains in the Filter toolbar after the filter was aborted. The return value is 0 if the `cbSize` member is invalid or the Filter toolbar has not been created.

## Version

Supported on EmEditor Professional Version 16.0 or later.
