# EE\_EXEC\_COMMAND

Executes a specified command. You can send this message explicitly or use
the [Editor\_ExecCommand](../macro/editor_execcommand) inline function.

```cpp
EE_EXEC_COMMAND
wParam = (WPARAM) (UINT) nCmdID;
lParam = 0;
```

## Parameters

_nCmdID_

The identifier of the command to be executed. See
[Command IDs](../cmdid/index).

## Return Value

The return value is not used.
