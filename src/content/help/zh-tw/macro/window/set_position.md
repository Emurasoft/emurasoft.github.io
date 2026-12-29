# SetPosition 方法 (Window 物件)

設定視窗的大小和位置。

### \[JavaScript\]

```javascript
wnd.SetPosition( x, y, width, height );
```

### \[VBScript\]

```vbscript
wnd.SetPosition x, y, width, height
```

## 參數

`x`

以像素為單位指定視窗的水平位置。

`y`

以像素為單位指定視窗的垂直位置。

`width`

以像素為單位指定視窗的寬度。

`height`

以像素為單位指定視窗的高度。

## 備註

位置採用螢幕坐標。對於子視窗，位置相對於父視窗的工作區。

## 範例

### \[JavaScript\]

以下範例會將 EmEditor 視窗移動到螢幕的左上角，並變更其大小。

```javascript
Window.SetPosition( 0, 0, 1200, 800 );
```

## 版本

支援 EmEditor 7.00 或之後的版本。
