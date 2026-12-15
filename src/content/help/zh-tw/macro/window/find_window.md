# FindWindow 方法 (Window 對象)

透過類別名稱和/或一個視窗標題尋找子 [Window 對象](../window/index)。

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

指定視窗的類別名稱。如果此參數為空，則符合所有類別名稱。

`strCaption`

指定視窗名稱 (標題) 。如果此參數為空，則符合所有視窗名稱。

## 備註

此方法只搜尋該視窗的直接子視窗。如果沒有符合的子視窗，會發生錯誤。

## 範例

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

支援 EmEditor 7.00 或之後的版本。
