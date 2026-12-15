# FindWindow 方法 (Window 對象)

通過類名和/或一個視窗標題尋找子 [Window 對象](../window/index)。

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindow( strClass, strCaption )
```

## 參數

`strClass`

指定視窗的類名。如果此參數為空，所有類名相符合。

`strCaption`

指定視窗名稱 (標題) 。如果此參數為空，所有視窗名稱相符合。

## 備註

此方法只搜尋該視窗的直接子視窗。如果沒有符合的子視窗，會發生錯誤。

## 示例

### \[JavaScript\]

```javascript
wnd = FindWindow( "EmEditorView", "" );
alert( wnd.Caption );
```

### \[VBScript\]

```vbscript
Set wnd = FindWindow( "EmEditorView", "" )
alert wnd.Caption
```

## 版本

支持 EmEditor 7.00 或之後的版本。
