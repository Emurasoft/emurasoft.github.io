# CellMode 屬性 (Document 對象)

設定或檢索一個旗標來顯示選取模式是否是儲存格選取模式。

### \[JavaScript\]

```javascript
b = document.CellMode;
document.CellMode = b;
```

### \[VBScript\]

```vbscript
b = document.CellMode
document.CellMode = b
```

## 範例

### \[JavaScript\]

```javascript
if( document.CellMode )  alert( "儲存格選取模式." );
else  alert( "不是儲存格選取模式." );
```

### \[VBScript\]

```vbscript
If document.CellMode Then
alert( "儲存格選取模式." )
Else
alert( "不是儲存格選取模式." )
End If
```

## 版本

支援 EmEditor 15.8 或之後的版本。
