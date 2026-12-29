# alert 方法 (Window 物件)

在一個簡單的對話方塊中顯示一條訊息和 **確定** 按鈕。

### \[JavaScript\]

```javascript
alert( strMessage[, strMessage2] );
```

### \[VBScript\]

```vbscript
alert strMessage[, strMessage2]
```

## 參數

`strMessage`

指定要顯示的訊息。

`strMessage2`

選用。指定要在第一條訊息下方顯示的額外的訊息。

## 備註

該對話方塊有一個 **停止巨集** 核取方塊。如果使用者選取它，巨集會停止。

## 範例

### \[JavaScript\]

以下範例會顯示行數。

```javascript
alert( document.GetLines() + " lines" );
```

## 版本

支援 EmEditor 4.00 或之後的版本。`strMessage2` 參數是在版本 20.2 中新增的。
