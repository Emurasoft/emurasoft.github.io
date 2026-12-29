# Editor\_GetModified

Retrieves the modified state of the text. You can use this inline function or explicitly send the [EE\_GET\_MODIFIED](../message/ee_get_modified) message.

```cpp
BOOL Editor_GetModified( HWND hwnd );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

## Return Values

If the text is modified, the return value is TRUE. If the text is not
modified, the return value is FALSE.

## Examples

The following example saves the document if it is modified and it has a file name.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( !Editor_GetModified( hwndView ) )  return;
	if( Editor_Info( hwndView, EI_GET_UNTITLED, 0 ) )  return;
	Editor_Info( hwndView, EI_SAVE_DOC, 0 );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
