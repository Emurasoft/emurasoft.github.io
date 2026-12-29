# Editor\_ShowTip

Shows or hides the tooltip. You can use this inline function or explicitly send the [EE\_SHOW\_TIP](../message/ee_show_tip) message.

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pTipInfo`

Pointer to the [TIP\_INFO](../structure/tip_info) structure.

## Return Values

The return value is not used.

## Examples

The following example displays a tooltip at the cursor.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 16.9 or later.
