# 扩展选区到逻辑行行首命令

## 摘要

把选区扩展到当前逻辑行的行首。

## 说明

把选区扩展到当前逻辑行的行首。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **扩展选区**
\> **扩展选区到逻辑行行首**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: ALT+SHIFT+HOME

## 插件命令ID

```
EEID_SHIFT_LOGICAL_HOME (4181)
```

## 宏

## \[JavaScript\]

```javascript
document.selection.StartOfLine(true,eeLineLogical);
```

## \[VBScript\]

```vbscript
document.selection.StartOfLine true,eeLineLogical
```
