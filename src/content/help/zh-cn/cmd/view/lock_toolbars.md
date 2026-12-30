# 锁定工具栏命令

## 摘要

锁定所有工具栏。

## 说明

锁定工具栏如果没有被锁定，或解除锁定工具栏如果工具栏已被锁定。当没有被锁定时，工具栏可以被通过拖曳在每个工具栏的左侧边缘上的把手来移动。被锁定的工具栏将不会移动，并且也不会在每个工具栏的左侧边缘上显示把手。

## 运行方法

- 默认菜单: **查看** \>
**工具栏** \> **锁定工具栏**
- [所有命令](../tools/all_commands): **查看** \>
**工具栏** \> **锁定工具栏**
- 工具栏: ![锁定工具栏](../../images/lock_toolbars.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_LOCK_TOOLBARS (4341)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4341);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4341
```
