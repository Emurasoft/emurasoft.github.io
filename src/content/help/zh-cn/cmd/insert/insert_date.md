# 时间和日期命令

## 摘要

插入时间与日期。

## 说明

在光标位置处插入当前时间和日期。这个命令会先插入时间，接着一个空格，跟着是日期。插入的时间与日期的格式可以在 [**自定义** 对话框](../../dlg/customize/index)的 [**格式** 页面](../../dlg/customize/format/index)上设定。如果在该页面上勾选了 **使用系统格式** 复选框，则使用 Windows 中指定的格式。

## 运行方法

- 默认菜单: **插入** \> **时间和日期**
- [所有命令](../tools/all_commands): **插入** \> **时间和日期**
- 工具栏: ![时间和日期](../../images/insert_date.webp)
- 状态栏: 无
- 默认快捷键: 无

## 插件命令ID

```
EEID_INSERT_DATE (4137)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateTimeDate);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateTimeDate
```
