# 在 CSV 中删除嵌入式换行符命令

## 摘要

在 CSV 文档中删除嵌入式换行符。

## 说明

在 CSV 文档中删除嵌入式换行符。如果在 **自定义** 对话框的 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上为该 CSV 格式选中了 **使用转义字符** 复选框，则此命令不可用。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **CSV** \> **高级** \> **删除嵌入式换行符**
- [所有命令](../tools/all_commands): **CSV** \> **高级** \> **删除嵌入式换行符**
- 工具栏: ![CSV 转换器按钮](../../images/convert_to.webp) \+ **删除嵌入式换行符**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_REMOVE_EMBEDDED_NL (3922)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3922);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3922
```
