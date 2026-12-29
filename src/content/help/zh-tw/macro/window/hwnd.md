# hWnd 屬性 (Window 物件)

檢索或設定視窗的控制代碼值。

### \[JavaScript\]

```javascript
h = wnd.hWnd;
wnd.hWnd = h;
```

### \[VBScript\]

```vbscript
h = wnd.hWnd
wnd.hWnd = h
```

## 範例

### \[JavaScript\]

以下範例會以十六進位數字顯示 EmEditor 視窗的控制代碼，與 Spy++ 等程式的顯示方式相同。

```javascript
alert( Number( Window.hWnd ).toString( 16 ) );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
