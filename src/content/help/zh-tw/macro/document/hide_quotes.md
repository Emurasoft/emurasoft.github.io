# HideQuotes 屬性 (Document 物件)

檢索或設定一個旗標，該旗標指示在 CSV 儲存格選取模式下是否啟用了「隱藏引號」顯示畫面。

### \[JavaScript\]

```javascript
b = document.HideQuotes;
document.HideQuotes = b;
```

### \[VBScript\]

```vbscript
b = document.HideQuotes
document.HideQuotes = b
```

## 範例

### \[JavaScript\]

```javascript
if( document.HideQuotes )  alert( "Hide Quotes Temporarily enabled." );
else  alert( "Hide Quotes Temporarily disabled." );
```

### \[VBScript\]

```vbscript
If document.HideQuotes Then
alert( "Hide Quotes Temporarily enabled." )
Else
alert( "Hide Quotes Temporarily disabled." )
End If
```

## 版本

支援 EmEditor 20.7 或之後的版本。
