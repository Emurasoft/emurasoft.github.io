# 粘贴包含换行符命令

## 摘要

插入剪贴板内容，并在换行点插入换行符。

## 说明

粘贴剪贴板内容，并在换行点插入换行符。如果文档没有换行，这个命令会粘贴内容而不插入换行符。在这个命令之前，用 [**复制** 命令](edit_copy) 或 [**剪切** 命令](edit_cut) 来把文本放到剪贴板中。

这个命令会用 [**系统默认编码**](../../glossary/systemdefaultencoding)，如果在属性对话框中的 [**常规** 页面](../../dlg/properties/general/index) 上的 **总是粘贴为系统默认编码** 复选框被勾选，或用 Unicode 如果该复选框没有被勾选。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **粘贴** \> **粘贴包含换行符**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: CTRL+J
- 默认快捷键 (Mac): ⌘J

## 插件命令ID

```
EEID_PASTE_RETURN (4133)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyNL);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyNL
```
