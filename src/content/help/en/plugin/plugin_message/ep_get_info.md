# EP\_GET\_INFO

Retrieves information about the plug-in.

```
EP_GET_INFO
hwnd = hwndParent;
wParam = flag;
lParam = 0;
```

## Parameters

`hwndParent`

The window handle of the EmEditor frame window or the EmEditor view.

`flag`

Specifies the type of information requested. It is one of the following values.

| Value | Meaning |
| --- | --- |
| EPGI\_ALLOW\_OPEN\_SAME\_GROUP | Returns TRUE if the plug-in allows EmEditor to open a new file in the same group. |
| EPGI\_ALLOW\_MULTIPLE\_INSTANCES | Returns TRUE if the plug-in supports multiple instances. If the plug-in should be allowed to run in more than one frame simultaneously, this message should return TRUE. Note that global variables will be shared when multiple instances are running. |
| EPGI\_MAX\_EE\_VERSION | Returns the newest version number of supported EmEditor \* 1000. Not sent by EmEditor. |
| EPGI\_MIN\_EE\_VERSION | Returns the oldest version number of supported EmEditor \* 1000. Not sent by EmEditor. |
| EPGI\_SUPPORT\_EE\_PRO | Returns TRUE if EmEditor Professional is supported. Not sent by EmEditor. |
| EPGI\_SUPPORT\_EE\_STD | Returns TRUE if EmEditor Standard is supported. Not sent by EmEditor. |
| EPGI\_USE\_CUSTOM\_BAR | Returns TRUE if the plug-in displays a custom bar. The plug-in is then listed with the other bars in the [Custom Bar Options](../../cmd/window/pane_menu) menu. (Supported on Version 25.1 or later) |

## Return Values

The return value depends on the flag parameter.

If you use the [framework](../framework/index), do not handle this message. Set `_ALLOW_OPEN_SAME_GROUP`, `_ALLOW_MULTIPLE_INSTANCES`, `_USE_CUSTOM_BAR` in your class instead. See [CETLFrame Member Variables](../member_variables/index).

## Examples

If you do not use the framework, add these lines to the `switch` statement of `PlugInProc` in [A Plug-in without the Framework (Tutorial)](../tutorial/no_framework).

```cpp
case EP_GET_INFO:
	return wParam == EPGI_ALLOW_OPEN_SAME_GROUP || wParam == EPGI_ALLOW_MULTIPLE_INSTANCES;
```

## Version

Supported on EmEditor Professional Version 5.00 or later.
