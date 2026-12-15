# CSV 模式命令

## 摘要

选择 CSV (逗号分隔) 模式。

## 说明

选择 CSV (逗号分隔) 模式。更确切地说，这个命令会选择 **自定义** 对话框的 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上列表中的第一个格式，默认为 CSV。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): 无
- 工具栏: ![CSV 模式](../../images/csv.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_MODE_CSV (4459)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4459);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4459
```
