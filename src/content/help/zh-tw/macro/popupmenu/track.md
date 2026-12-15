# Track 方法 (PopupMenu 對象)

顯示快顯功能表，檢索所選功能表項的識別碼。

### \[JavaScript\]

```javascript
id = popupmenu.Track( [flags] );
```

### \[VBScript\]

```vbscript
id = popupmenu.Track( [flags] )
```

## 參數

`flags`

選用。指定功能表要顯示的位置。能指定下列值。如果不指定，快顯功能表會在目前游標位置處顯示。

|     |     |
| --- | --- |
| eePosMouse | 在目前滑鼠指標位置處顯示快顯功能表。 |

## 返回值

返回所選功能表項目的識別碼；如果未選擇任何項目，則返回 0。

## 版本

支援 EmEditor 5.00 或之後的版本。
