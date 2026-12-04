# OEM/DOS字体命令

## 摘要

以OEM/DOS字体显示文本。

## 说明

从字体分类中选择OEM/DOS字体。每一个字体分类中的字体可以在 [**自定义字体** 对话框](../../dlg/properties/font/index) 中被设定。变更字体分类将不会改变打开文件的编码。如果你想要变更编码并重新载入文件，选择 [**重新载入**（多个项目）命令](../file/file_reload_defined)。

## 运行方法

- 默认菜单: **查看** \> **字体分类** \> **OEM/DOS**
- [所有命令](../tools/all_commands): **查看** \> **字体** \> **字体类别** \> **OEM/DOS**
- 工具栏: ![OEM/DOS字体按钮](../../images/fontpopup.webp)（点击箭头） \> **字体分类** \> **OEM/DOS**
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_CHARSET_OEM (8719)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(8719);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 8719
```
