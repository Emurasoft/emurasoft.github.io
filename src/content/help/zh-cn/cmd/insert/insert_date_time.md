# 日期与时间命令

## 摘要

插入日期与时间。

## 说明

在光标位置处插入当前日期和时间。这个命令会先插入日期，接着一个空格，跟着是时间。插入的日期与时间的格式可以在 [**自定义** 对话框](../../dlg/customize/index)的 [**格式** 页面](../../dlg/customize/format/index)上设定。如果在该页面上勾选了 **使用系统格式** 复选框，则使用 Windows 中指定的格式。

## 运行方法

- 默认菜单: **插入** \> **日期与时间**
- [所有命令](../tools/all_commands): **插入** \> **日期与时间**
- 工具栏: ![日期与时间](../../images/insert_date.webp)
- 状态栏: 无
- 默认快捷键: SHIFT+F5
- 默认快捷键 (Mac): ⇧F5

## 插件命令ID

```
EEID_INSERT_DATE_TIME (4138)
```

## 宏

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateDateTime);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateDateTime
```
