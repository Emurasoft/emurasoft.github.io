# 日期和時間命令

## 摘要

插入日期和時間。

## 說明

在游標位置處插入目前的日期和時間。這個命令會先插入日期，接著一個空格，跟著是時間。插入的時間與日期的格式可以在 [**自訂** 對話方塊](../../dlg/customize/index)的 [**格式** 頁面](../../dlg/customize/format/index)上設定。如果在該頁面上勾選了 **使用系統格式** 核取方塊，則會使用 Windows 中指定的格式。

## 執行方法

- 預設功能表: **插入** \> **日期和時間**
- [全部命令](../tools/all_commands): **插入** \> **日期和時間**
- 工具列: ![日期和時間](../../images/insert_date.webp)
- 狀態列: 無
- 預設鍵盤快速鍵: SHIFT+F5
- 預設鍵盤快速鍵 (Mac): ⇧F5

## 外掛程式命令ID

```
EEID_INSERT_DATE_TIME (4138)
```

## 巨集

### \[JavaScript\]

```javascript
document.selection.InsertDate(eeDateDateTime);
```

### \[VBScript\]

```vbscript
document.selection.InsertDate eeDateDateTime
```
