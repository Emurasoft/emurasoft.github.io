# 插入表情符号命令

## 摘要

打开 Windows 表情符号面板，插入表情符号、颜文字和符号。

## 说明

在光标处打开 Windows 表情符号面板（与 Windows 徽标键 + 句号相同的面板）。在面板中选择的表情符号、颜文字和符号会作为文本插入到光标处。无法插入 GIF 等图像。这个命令可在 Windows 10 版本 1709 或更高版本中使用，文档为只读时不可用。

## 运行方法

- 默认菜单: **插入** \> **插入表情符号**
- [所有命令](../tools/all_commands): **插入** \> **插入表情符号**
- 工具栏: ![插入表情符号](../../images/insert_emoji.webp)
- 状态栏: 无
- 默认快捷键: 无
- 默认快捷键 (Mac): ⌃⌘Space

## 插件命令ID

```
EEID_INSERT_EMOJI (23294)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23294);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23294
```
