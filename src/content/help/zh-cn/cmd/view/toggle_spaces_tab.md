# 插入空格代替制表符命令

## 摘要

插入空格代替制表符。

## 说明

当按下Tab键时，插入空格而不是一个tab字符。如果 .editorconfig 文件为该文档指定了 `indent_style`，此命令不可用。

## 运行方法

- 默认菜单: **查看** \> **制表符/缩进** \> **将制表符转换为空格**
- [所有命令](../tools/all_commands): **查看** \> **制表符/缩进** \> **将制表符转换为空格**
- Toolbar:
![插入空格代替制表符](../../images/space_tab24x16.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_TOGGLE_SPACES_TAB (4541)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4541);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4541
```
