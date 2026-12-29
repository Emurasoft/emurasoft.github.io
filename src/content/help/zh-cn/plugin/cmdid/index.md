# 命令 ID

EmEditor 的每个命令都有一个编号，即命令 ID。头文件 `plugin.h` 为每个编号定义了一个常数。这些常数的名称以 `EEID_` 开头。

## 在插件中使用命令 ID

- [Editor\_ExecCommand](../macro/editor_execcommand) 运行命令。
- [Editor\_QueryStatus](../macro/editor_querystatus) 返回命令是否可用，以及是否处于打开状态。

具有相同功能的消息是 [EE\_EXEC\_COMMAND](../message/ee_exec_command) 和 [EE\_QUERY\_STATUS](../message/ee_query_status)。有关示例，请参阅[运行命令和宏 (教程)](../tutorial/commands)。

## 在宏中使用命令 ID

宏使用编号：`editor.ExecuteCommandByID( 4099 );` 运行 **保存** 命令。请参阅 [ExecuteCommandByID 方法](../../macro/editor/editor_executecommandbyid)。

## 所有命令

[命令 ID 列表](list)按类别列出了所有命令。[命令参考](../../cmd/index)中每个命令的页面也包含其 ID。

```{toctree}
:maxdepth: 1
list
```
