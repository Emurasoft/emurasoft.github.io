# 取消注释命令

## 摘要

删除选定区域或当前行的注释标记。

## 说明

删除每个选定行开头的行注释标记。如果没有选择内容，这个命令会删除当前行的行注释标记。如果选定区域在行的中间开始或结束，这个命令会删除选定区域开头和末尾的块注释标记 (例如 `/*` 和 `*/`)。在垂直选择或多重选择时，每个选区会分别被取消注释。

只有在当前配置定义了注释标记，或者使用 HTML 语法时，此命令才可用。

## 运行方法

- 默认菜单: **转换** \> **取消注释**
- [所有命令](../tools/all_commands): **转换** \> **取消注释**
- 工具栏: ![取消注释按钮](../../images/edituncomment.webp)
- 状态栏: 无
- 默认快捷键: Ctrl+K, U

## 插件命令ID

```
EEID_EDIT_UNCOMMENT (4372)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4372);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4372
```
