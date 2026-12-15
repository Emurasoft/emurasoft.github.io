# 语法检查命令

## 摘要

检查当前文档的语法并显示结果。

## 说明

检查当前文档的语法，并在语法检查器中显示结果。只有在属性对话框的 [**语法检查** 页面](../../dlg/properties/validation/index) 上勾选了 **启用语法检查** 复选框时，此命令才可用。如果文档类型为 CSV，文档必须处于 CSV 模式。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **语法检查**
- 工具栏: ![语法检查](../../images/csv_validate.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_CSV_VALIDATE (3990)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3990);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3990
```
