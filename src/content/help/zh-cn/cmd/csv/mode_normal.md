# 标准模式命令

## 摘要

退出分隔值查看模式。

## 说明

清除CSV (逗号分隔)，TSV (制表符分隔)，和DSV (用户定义的分隔符分隔) 模式。

如果在菜单中选择此命令时按住 Shift 键，将对群组中的所有文档执行此命令。按住 Shift 键时，菜单中的命令名称后会显示“(群组中的所有文档)”。

## 运行方法

- 默认菜单: **CSV** \> **标准模式**
- [所有命令](../tools/all_commands): **CSV** \> **标准模式**
- 工具栏: ![标准模式](../../images/default_mode.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_MODE_NORMAL (4472)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4472);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4472
```
