# GetLine 方法 (Document 物件)

檢索指定行上的文字。

### \[JavaScript\]

```javascript
str = document.GetLine( yLine [, nFlags ] );
```

### \[VBScript\]

```vbscript
str = document.GetLine( yLine [, nFlags ] )
```

## 參數

`yLine`

指定要檢索的文字的行號（從 1 開始）。

`nFlags`

可選項。您能從如下值中指定一個組合。如果您不指定任何值，EmEditor 會預設指定不帶換行符號的邏輯坐標。

|     |     |
| --- | --- |
| eeGetLineView | 指定顯示坐標。 |
| eeGetLineWithNewLines | 在文字中加上換行符號。 |

## 範例

### \[JavaScript\]

以下範例會顯示前三行。

```javascript
str = "";
nLines = document.GetLines();
for( y = 1; y <= nLines && y <= 3; y++ ) {
	str += document.GetLine( y ) + "\r\n";
}
alert( str );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
