# Saved 屬性 (Document 對象)

檢索或設定表示自從上次被儲存或打開後文檔是否已被修改的旗標。

### \[JavaScript\]

```javascript
bSaved = document.Saved;
document.Saved = bSaved;
```

### \[VBScript\]

```vbscript
bSaved = document.Saved
document.Saved = bSaved
```

## 範例

### \[JavaScript\]

```javascript
if( document.Saved )  alert( "The document is not changed." );
else  alert( "The document is changed." );
```

### \[VBScript\]

```vbscript
If document.Saved Then
alert( "The document is not changed." )
Else
alert( "The document is changed." )
End If
```

## 版本

支援 EmEditor 4.00 或之後的版本。
