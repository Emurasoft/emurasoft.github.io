# Add 方法 (PopupMenu 對象)

新增一個新的項目到功能表末尾。

### \[JavaScript\]

```javascript
popupmenu.Add( strText, id[, flags] );
```

### \[VBScript\]

```vbscript
popupmenu.Add strText, id[, flags]
```

## 參數

`strText`

指定要顯示的文字。如果 eeMenuSeparator 在 `flags` 參數中被設定，必須指定一個空字串。

`id`

指定新功能表項目的識別碼。Track 方法把識別碼作為返回值。如果 eeMenuSeparator 在 `flags` 參數中被設定，必須指定 0。

`flags`

選用。指定項目的狀態。能指定下列旗標。

|     |     |
| --- | --- |
| eeMenuChecked | 把一個選中標記放在功能表項目旁。 |
| eeMenuGrayed | 停用功能表項目並且讓它變為灰色，這樣就不能選擇它。 |
| eeMenuSeparator | 畫一條水平分隔線。這個旗標不能與其他旗標合用。 |

## 版本

支援 EmEditor 5.00 或之後的版本。
