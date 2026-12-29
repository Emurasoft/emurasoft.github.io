# EE\_EXEC\_PLUGIN

Executes a specified plug-in. You can send this message explicitly or use
the [Editor\_ExecPlugin](../macro/editor_execplugin) inline function.

```cpp
EE_EXEC_PLUGIN
wParam = (WPARAM) (EXEC_PLUGIN_INFO*) pPluginInfo;
lParam = 0;
```

## Parameters

`pPluginInfo`

Pointer to the [`EXEC_PLUGIN_INFO` structure](../structure/exec_plugin_info).

## Return Value

If the plug-in is found, the return value is S\_OK. With PLUGIN\_FLAG\_EXEC\_COMMAND, this is also so if the command of the plug-in is disabled and nothing is run. If the plug-in is not loaded in EmEditor, the return value is E\_CANNOT\_FIND\_PLUGIN. If PLUGIN\_FLAG\_USER\_MSG is specified and the plug-in does not export the PlugInProc function, the return value is E\_NOTIMPL. If the `cbSize` member of the `EXEC_PLUGIN_INFO` structure is not valid, the return value is 0 and nothing is done.

The result is stored in the `nResult` member of the `EXEC_PLUGIN_INFO` structure. If PLUGIN\_FLAG\_EXEC\_COMMAND is specified, `nResult` is 0. If PLUGIN\_FLAG\_USER\_MSG is specified, the meaning of `nResult` depends on each plug-in. If PLUGIN\_FLAG\_QUERY\_STATUS is specified, `nResult` is a combination of the following values.

| Value | Meaning |
| --- | --- |
| STATUS\_ENABLED | The plug-in is enabled. |
| STATUS\_LATCHED | The plug-in is checked. |

## Version

Supported on EmEditor Professional Version 15.5 or later.
