# 逆透视命令

## 摘要

通过平展 CSV 数据将列转换为行。

## 说明

该命令会显示 [**逆透视** 对话框](../../dlg/unpivot/index)，并通过平展 CSV 数据将列转换为行。当有行被隐藏 (例如被筛选) 时，此命令不可用。

## 运行方法

- 默认菜单: **CSV** \> **高级** \> **逆透视**
- [所有命令](../tools/all_commands): **CSV** \> **高级** \> **逆透视**
- 工具栏: ![逆透视按钮](../../images/unpivot.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_UNPIVOT (4083)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4083);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4083
```
