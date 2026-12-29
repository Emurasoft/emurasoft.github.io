# LeftX 屬性 (Window 物件)

以像素為單位返回或設定指定視窗的水平位置。

### \[JavaScript\]

```javascript
x = wnd.LeftX;
wnd.LeftX = x;
```

### \[VBScript\]

```vbscript
x = wnd.LeftX
wnd.LeftX = x
```

## 備註

返回的位置採用螢幕坐標。為子視窗設定此屬性時，位置相對於父視窗的工作區。

## 範例

### \[JavaScript\]

以下範例會將 EmEditor 視窗移動到螢幕的左邊緣。

```javascript
Window.LeftX = 0;
```

## 版本

支援 EmEditor 7.00 或之後的版本。
