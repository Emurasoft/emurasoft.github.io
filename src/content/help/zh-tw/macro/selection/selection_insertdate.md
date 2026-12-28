# InsertDate 方法 (Selection 物件)

插入目前的時間和日期。

### \[JavaScript\]

```javascript
document.selection.InsertDate( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertDate nFlags
```

## 參數

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eeDateTimeDate | 指定時間，後跟一個空白，然後日期。 |
| eeDateDateTime | 指定日期，後跟一個空白，然後時間。 |

## 備註

用於時間與日期的格式能在自訂對話方塊的 [**格式** 頁面](../../dlg/customize/format/index) 上組態。如果勾選了 **使用系統格式** 核取方塊，則使用在 Windows 上組態的格式。

## 範例

### \[JavaScript\]

以下範例會插入日期和時間。

```javascript
document.selection.InsertDate( eeDateDateTime );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
