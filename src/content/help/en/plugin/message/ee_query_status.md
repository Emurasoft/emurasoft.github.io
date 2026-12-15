# EE\_QUERY\_STATUS

Queries the status of the command, whether the command is enabled and whether
the command is a checked status. You can send this message explicitly or by
using the [Editor\_QueryStatus](../macro/editor_querystatus) inline function.

```cpp
EE_QUERY_STATUS
wParam = (WPARAM) (UINT) nCmdID;
lParam = (LPARAM) (BOOL*) pbChecked;
```

## Parameters

`nCmdID`

The identifier of the command on which the status is queried. See
[Command IDs](../cmdid/index).

`pbChecked`

Pointer to a variable that receives a checked status (TRUE indicates the
command is checked, FALSE indicates the command is not checked). This parameter cannot be NULL. If it is NULL, the return value is zero.

## Return Values

If the command is enabled, the return value is nonzero. If the command is
not enabled, the return value is zero.
