# confirm 方法 (Window 對象)

在一個簡單的對話方塊內顯示一條消息以及「OK」和「Cancel」按鈕。

### \[JavaScript\]

```javascript
bAnswer = confirm( strQuestion, strMessage2 );
```

### \[VBScript\]

```vbscript
bAnswer = confirm( strQuestion, strMessage2 )
```

## 參數

`strQuestion`

指定要顯示的消息。

`strMessage2`

可選項。指定要在第一條消息下方顯示的額外的消息。

## 返回值

返回 true 如果選擇「OK」按鈕，或者返回 false 如果選擇「Cancel」按鈕。

## 備註

該對話方塊有一個 **停止巨集** 核取方塊。如果使用者選取它，巨集會停止。

## 版本

支持 EmEditor 4.00 或之後的版本。
