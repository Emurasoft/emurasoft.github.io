# FindWindow 方法 (Window 對象)

通過類名和/或一個視窗標題尋找子 [Window 對象](../window/index)。

## 

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
wndChild = wnd.FindWindow( strClass, strCaption )
```

## 參數

_strClass_

指定視窗的類名。如果此參數為空，所有類名相符合。

_strCaption_

指定視窗名稱 (標題) 。如果此參數為空，所有視窗名稱相符合。

## 示例

### \[JavaScript\]

```javascript
wnd = FindWindow( "EmEditorView", "" );
alert( wnd.Caption );
```

### \[VBScript\]

```vbscript
wnd = FindWindow( "EmEditorView", "" )
alert wnd.Caption
```

## 版本

支持 EmEditor 7.00 或之後的版本。
