# InsertDate 方法 (Selection 對象)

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

指定一個下列值的組合:

|     |     |
| --- | --- |
| eeDateTimeDate | 指定時間，后跟一個空白，然后日期。 |
| eeDateDateTime | 指定日期，后跟一個空白，然后時間。 |

## 備註

用於時間與日期的格式能在自訂對話方塊的 [**格式** 頁面](../../dlg/customize/format/index) 上組態。如果勾選了 **使用系統格式** 核取方塊，則使用在 Windows 上組態的格式。

## 版本

支持 EmEditor 4.00 或之後的版本。
