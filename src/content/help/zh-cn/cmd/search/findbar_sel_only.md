# 仅限于选区内 (查找工具栏) 命令

## 摘要

切换查找工具栏上「仅限于选区内」按钮的状态。

## 说明

切换查找工具栏上「仅限于选区内」按钮的状态。当这个命令被切换时，用 **查找** 功能将仅在选取的区域中搜索。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **搜索**
\> **查找工具栏** \> **仅限于选区内**
- 工具栏: ![仅限于选区内按钮](../../images/find_sel_only.webp) (查找工具栏)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_FINDBAR_SEL_ONLY (4580)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4580);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4580
```
