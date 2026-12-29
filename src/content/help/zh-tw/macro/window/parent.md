# Parent 屬性 (Window 物件)

返回父視窗物件。

### \[JavaScript\]

```javascript
w = wnd.Parent;
```

### \[VBScript\]

```vbscript
Set w = wnd.Parent
```

## 備註

此屬性為唯讀。如果該視窗沒有父視窗，此屬性返回 null (在 VBScript 中為 Nothing)。

## 範例

### \[JavaScript\]

以下範例會顯示包含文字區域的視窗的標題。

```javascript
wnd = Window.FindWindow( "EmEditorView", "" );
alert( wnd.Parent.Caption );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
