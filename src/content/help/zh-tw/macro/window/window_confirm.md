# confirm 方法 (Window 物件)

在一個簡單的對話方塊中顯示一條訊息以及 **確定** 和 **取消** 按鈕。

### \[JavaScript\]

```javascript
bAnswer = confirm( strQuestion[, strMessage2] );
```

### \[VBScript\]

```vbscript
bAnswer = confirm( strQuestion[, strMessage2] )
```

## 參數

`strQuestion`

指定要顯示的訊息。

`strMessage2`

選用。指定要在第一條訊息下方顯示的額外的訊息。

## 返回值

如果選擇 **確定** 按鈕，則返回 true；如果選擇 **取消** 按鈕，則返回 false。

## 備註

該對話方塊有一個 **停止巨集** 核取方塊。如果使用者選取它，巨集會停止。

## 範例

### \[JavaScript\]

以下範例會在清除文件之前先詢問。

```javascript
if( confirm( "Delete all the text?" ) ) {
	document.selection.SelectAll();
	document.selection.Delete();
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。`strMessage2` 參數是在版本 20.2 中新增的。
