# FindWindowByID 方法 (Window 對象)

通過視窗標識符尋找子 Window 對象。

### \[JavaScript\]

```javascript
wndChild = wnd.FindWindowByID( id );
```

### \[VBScript\]

```vbscript
Set wndChild = wnd.FindWindowByID( id )
```

## 參數

`id`

指定視窗標識符。

## 備註

此方法搜尋該視窗的所有子系視窗。如果沒有視窗具有該標識符，會發生錯誤。

## 版本

支持 EmEditor 7.00 或之後的版本。
