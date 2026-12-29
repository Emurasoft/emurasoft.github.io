# Editor\_ShowOutline

Shows or hides the outline. You can use this inline function or explicitly send the [EE\_SHOW\_OUTLINE](../message/ee_show_outline) message.

```cpp
void Editor_ShowOutline( HWND hwnd, WPARAM nFlags );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nFlags`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| SHOW\_OUTLINE\_SHOW | Shows outline. |
| SHOW\_OUTLINE\_HIDE | Hides outline. |

## Return Values

The return value is not used.

Nothing happens if the document is opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode.

This setting is not saved. When another document is activated, EmEditor uses the setting of its configuration again. To keep the outline, call this function in EVENT\_DOC\_SEL\_CHANGED.

## Examples

The following example displays the outline guide, and hides it when the plug-in is run again.

```cpp
static bool s_bShow = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bShow = !s_bShow;
	Editor_ShowOutline( hwndView, s_bShow ? SHOW_OUTLINE_SHOW : SHOW_OUTLINE_HIDE );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 6.00 or later.
