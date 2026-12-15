# 还原标签页窗口位置命令

## 摘要

还原标签页窗口至上次保存的位置。

## 说明

这个命令会还原标签页窗口至上次保存的位置。当标签页窗口在被移动或调整大小后关闭时，或者在 [**自定义** 对话框](../../dlg/customize/index) 的 [**窗口** 页面](../../dlg/customize/window/index) 上勾选了 **还原标签页窗口位置** 复选框的情况下禁用标签页时，会自动保存标签页窗口位置。在保存位置之前，此命令处于禁用状态。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **窗口**
\> **还原** \> **还原标签页窗口位置**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_RESTORE_COMBINED_POS (4543)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4543);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4543
```
