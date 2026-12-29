# Top 屬性 (Window 物件)

以像素為單位返回或設定指定視窗的垂直位置。

### \[JavaScript\]

```javascript
y = wnd.Top;
wnd.Top = y;
```

### \[VBScript\]

```vbscript
y = wnd.Top
wnd.Top = y
```

## 備註

返回的位置採用螢幕坐標。為子視窗設定此屬性時，位置相對於父視窗的工作區。

## 範例

### \[JavaScript\]

以下範例會將 EmEditor 視窗移動到螢幕的頂端。

```javascript
Window.Top = 0;
```

## 版本

支援 EmEditor 7.00 或之後的版本。
