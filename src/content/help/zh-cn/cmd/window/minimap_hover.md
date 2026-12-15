# 悬停时显示迷你地图命令

## 摘要

当鼠标悬停在垂直滚动条上时显示迷你地图。

## 说明

切换当鼠标悬停在垂直滚动条上时是否显示迷你地图。当迷你地图始终显示时，此命令处于禁用状态。此命令仅在 Professional 版本中可用，并且仅当在配置属性对话框的 [**滚动** 页面](../../dlg/properties/scroll/index) 上勾选了 **在垂直滚动条上显示标记** 复选框时才可用。该设置会保存到当前配置中。

## 运行方法

- 默认菜单: 无
- [所有命令](../tools/all_commands): **窗口**
\> **滚动**
\> **悬停时显示迷你地图**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令 ID

```
EEID_MINIMAP_HOVER (4044)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4044);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4044
```
