# EE\_GET\_ACTIVE\_STRING

Retrieves the active string (such as a URL or a mail address) at the mouse pointer. If there is no active string, or in Fast View mode, the string is empty. You can send this message
explicitly or use the [Editor\_GetActiveString](../macro/editor_getactivestring) inline function.

```cpp
EE_GET_ACTIVE_STRING
wParam = (WPARAM) 0;
lParam = (LPARAM) (ACTIVE_STRING_INFO*) pInfo;
```

## Parameters

`pInfo`

Pointer to the [ACTIVE\_STRING\_INFO](../structure/active_string_info) structure.

## Return Values

Returns the size of the buffer in characters needed to retrieve the active string including the terminating NULL character.

## Version

Supported on Version 16.9 or later.
