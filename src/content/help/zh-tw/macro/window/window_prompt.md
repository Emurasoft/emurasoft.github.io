# prompt 方法 (Window 物件)

顯示一個對話方塊來輸入字串。

### \[JavaScript\]

```javascript
strAnswer = prompt( strMessage, strDefault[, flags] );
```

### \[VBScript\]

```vbscript
strAnswer = prompt( strMessage, strDefault[, flags] )
```

## 參數

`strMessage`

指定要顯示的訊息。

`strDefault`

指定一個預設字串顯示在該文字方塊中。

`flags`

可選。指定以下值之一。如果省略，則指定為 0。

|     |     |
| --- | --- |
| 0 | 顯示單行文字方塊。 |
| eePromptMultiline | 顯示多行文字方塊。 |

## 返回值

如果選擇 **確定** 按鈕，則返回使用者在文字方塊中輸入的字串；如果選擇 **取消** 按鈕，則返回空字串。

## 範例

### \[JavaScript\]

以下範例會要求輸入行號，並將游標移動到該行。

```javascript
str = prompt( "Line number", "1" );
if( str != "" ) {
	document.selection.SetActivePoint( eePosLogical, 1, parseInt( str, 10 ) );
}
```

## 版本

支援 EmEditor 4.00 或之後的版本。`flags` 參數是在版本 20.3 中新增的。
