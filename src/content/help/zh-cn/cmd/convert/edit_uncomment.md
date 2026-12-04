# 取消注释命令

## 摘要

删除选定区域或当前行的注释标记。

## 说明

删除选定区域每一行开头处的注释标记。如果文档中没有任何选取，这个命令会移除当前行中的注释。

## 运行方法

- 默认菜单: **转换** \> **取消注释**
- [所有命令](../tools/all_commands): **转换** \> **取消注释**
- 工具栏: ![取消注释按钮](../../images/edituncomment.webp)
- 状态栏: 无
- 默认快捷键: 无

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
