# FindWindow 方法 (Shell 對象)

透過類別名稱和/或視窗標題尋找頂層 [Window 對象](../window/index)。

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( strClass, strCaption );
```

### \[VBScript\]

```vbscript
Set wnd = shell.FindWindow( strClass, strCaption )
```

## 參數

`strClass`

指定視窗類別名稱。如果這個參數為空，所有類別名稱都符合。

`strCaption`

指定視窗名稱 (標題)。如果該參數為空，所有視窗名稱都符合。

## 備註

如果沒有符合的視窗，此方法返回 null (在 VBScript 中為 Nothing)。

## 範例

### \[JavaScript\]

```javascript
wnd = shell.FindWindow( "", "Calculator" );
wnd.SetForeground();
```

### \[VBScript\]

```vbscript
Set wnd = shell.FindWindow( "", "Calculator" )
wnd.SetForeground
```

## 版本

支援 EmEditor 7.00 或之後的版本。
