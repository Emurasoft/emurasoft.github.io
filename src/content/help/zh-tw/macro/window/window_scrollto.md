# scrollTo 方法 (Window 物件)

把視窗捲動至指定的位置。

### \[JavaScript\]

```javascript
scrollTo( x, y);
```

### \[VBScript\]

```vbscript
scrollTo x, y
```

## 參數

`x`

指定要捲動到的水平位置 (以欄為單位)。該位置以 1 為基準。

`y`

指定要捲動到的垂直位置 (以行為單位)。該位置以 1 為基準。

## 備註

如果 Window 物件不是 EmEditor 視窗，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會顯示文件的開頭。游標不會移動。

```javascript
scrollTo( 1, 1 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
