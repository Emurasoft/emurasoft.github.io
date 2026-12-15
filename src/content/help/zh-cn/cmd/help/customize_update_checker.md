# 自定义更新检查器命令

## 摘要

自定义更新检查器。

## 说明

打开 **自定义** 对话框的 [**更新** 页面](../../dlg/customize/update/index)，你可以指定 EmEditor 检查更新的频率以及下载和保存更新的位置。

EmEditor (MSI) 的更新检查器将于 2027 年 3 月 31 日 (UTC) 之后停用。在该日期之后，此命令将不可用。

Microsoft Store 版本中不提供此命令。在便携版中，或者未安装更新功能时，将显示错误消息。

## 运行方法

- 默认菜单: **帮助** \> **自定义更新检查器**
- [所有命令](../tools/all_commands): **帮助** \> **自定义更新检查器**
- 工具栏: 无
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_CUSTOMIZE_UPDATE_CHECKER (4482)
```

## 宏

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4482);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4482
```
