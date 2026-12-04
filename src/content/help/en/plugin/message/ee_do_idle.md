# EE\_DO\_IDLE

Refreshes the toolbar, the window title, the tab, and others. You can send this message explicitly or use the
[Editor\_DoIdle](../macro/editor_doidle) inline function.

```cpp
EE_DO_IDLE
wParam = (WPARAM) (BOOL) bResetTab;
lParam = (LPARAM) 0;
```

## Parameters

_bResetTab_

Resets the tab.

## Return Values

The return value is not used.

## Version

Supported on EmEditor Professional Version 6.00 or later.
