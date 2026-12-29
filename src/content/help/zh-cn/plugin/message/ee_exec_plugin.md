# EE\_EXEC\_PLUGIN

执行一个指定的插件。你可以明确地发送该消息或用 [Editor\_ExecPlugin](../macro/editor_execplugin) 内联函数。

```cpp
EE_EXEC_PLUGIN
wParam = (WPARAM) (EXEC_PLUGIN_INFO*) pPluginInfo;
lParam = 0;
```

## 参数

`pPluginInfo`

指向 [**EXEC\_PLUGIN\_INFO** 结构](../structure/exec_plugin_info)。

## 返回值

如果找到了插件，返回值是 S\_OK。指定 PLUGIN\_FLAG\_EXEC\_COMMAND 时，即使插件的命令已禁用而没有执行任何操作，返回值也是 S\_OK。如果插件未载入 EmEditor，返回值是 E\_CANNOT\_FIND\_PLUGIN。如果指定了 PLUGIN\_FLAG\_USER\_MSG 而插件没有导出 PlugInProc 函数，返回值是 E\_NOTIMPL。如果 `EXEC_PLUGIN_INFO` 结构的 `cbSize` 成员无效，返回值是 0，并且不执行任何操作。

结果存储在 `EXEC_PLUGIN_INFO` 结构的 `nResult` 成员中。如果指定的是 PLUGIN\_FLAG\_EXEC\_COMMAND，`nResult` 为 0。如果指定 PLUGIN\_FLAG\_USER\_MSG，`nResult` 的含义取决于插件。如果指定 PLUGIN\_FLAG\_QUERY\_STATUS，`nResult` 则会是下列值的组合。

| 值 | 含义 |
| --- | --- |
| STATUS\_ENABLED | 启用插件。 |
| STATUS\_LATCHED | 勾选插件。 |

## 版本

支持 EmEditor Professional Version 15.5 或之后的版本。
