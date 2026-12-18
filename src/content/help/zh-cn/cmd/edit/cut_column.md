# 剪切列命令

## 摘要

剪切所选的列或当前列并把剪切的内容移到剪贴板中。

## 说明

剪切所选的列或当前列并把剪切的内容移到剪贴板中。只有在 CSV 模式或二进制 (十六进制视图) 下，此命令才可用，当文档为只读或启用仅编辑选定区域模式时，此命令不可用。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **编辑** \> **剪切** \> **剪切列**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_CUT_COLUMN (3963)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3963);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3963
```
