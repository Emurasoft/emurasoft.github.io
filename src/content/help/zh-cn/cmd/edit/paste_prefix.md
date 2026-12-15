# 粘贴为引用文本命令

## 摘要

插入剪贴板内容，并在每行开头添加引用字符。

## 说明

在光标位置粘贴剪贴板中的内容，并在每一行的开头加上引用字符。引用字符可以在属性对话框中的 [**常规** 页面](../../dlg/properties/general/index) 上的 **引用字符** 文本框中设置。在这个命令之前，用 [**复制** 命令](edit_copy) 或 [**剪切** 命令](edit_cut) 来把文本放到剪贴板中。

这个命令会用 [**系统默认编码**](../../glossary/systemdefaultencoding)，如果在属性对话框中的 [**常规** 页面](../../dlg/properties/general/index) 上的 **总是粘贴为系统默认编码** 复选框被勾选，或用 Unicode 如果该复选框没有被勾选。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **粘贴**
\> **粘贴为引用文本**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_PASTE_PREFIX (4132)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.Paste(eeCopyQuotes);
```

### \[VBScript\]

```vbscript
document.selection.Paste eeCopyQuotes
```
