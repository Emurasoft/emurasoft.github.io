# EP\_USER\_MSG

Sends the plug-in user-defined messages.

```
EP_USER_MSG
hwnd = hwndView;
wParam = wParam;
lParam = lParam;
```

## Parameters

`hwndView`

The window handle to the EmEditor view.

`wParam`

The first parameter. The meaning of this parameter depends on the plug-in.

`lParam`

The second parameter. The meaning of this parameter depends on the plug-in.

## Return Values

The meaning of the return values depends on the plug-in.

## Remarks

This message is sent when another plug-in uses the [Editor\_ExecPlugin](../macro/editor_execplugin) inline function with PLUGIN\_FLAG\_USER\_MSG, or when a macro uses the [`ExecutePlugin`](../../macro/editor/editor_executeplugin) method with eePluginUserMessage.

If you use the [framework](../framework/index), it calls the function `UserMessage` of your class when this message comes.

## Examples

The following example returns the sum of the number and the length of the string.

```cpp
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	LPCWSTR psz = (LPCWSTR)lParam;
	return (LRESULT)( wParam + ( psz ? wcslen( psz ) : 0 ) );
}
```

[Exchanging Data with Macros and Plug-ins (Tutorial)](../tutorial/messages) has a longer example.

## Version

Supported on Version 15.5 or later.
