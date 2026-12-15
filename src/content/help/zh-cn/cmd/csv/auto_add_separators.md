# 自动添加分隔符命令

## 摘要

在标准模式下自动检测并添加分隔符，以准备转换为固定列宽。

## 说明

自动检测并添加分隔符当在标准模式下准备转换为固定列宽模式时。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **CSV** \> **分隔符** \> **自动添加分隔符**
- 工具栏: ![列/分隔符按钮](../../images/columns_separators.webp) \+ 自动添加分隔符
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_AUTO_ADD_SEPARATORS (3885)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3885);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3885
```
