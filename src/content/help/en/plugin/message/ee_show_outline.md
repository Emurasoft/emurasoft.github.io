# EE\_SHOW\_OUTLINE

Shows or hides the outline. You can send this message
explicitly or use the [Editor\_ShowOutline](../macro/editor_showoutline) inline function.

```cpp
EE_SHOW_OUTLINE
wParam = (WPARAM) (INT_PTR) nFlags;
lParam = 0;
```

## Parameters

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | Shows outline. |
| SHOW\_OUTLINE\_HIDE | Hides outline. |

## Return Values

The return value is not used.

Nothing happens if the document is opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode.

This setting is not saved. When another document is activated, EmEditor uses the setting of its configuration again. To keep the outline, send this message in EVENT\_DOC\_SEL\_CHANGED.

## Version

Supported on EmEditor Professional Version 6.00 or later.
