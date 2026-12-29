# scrollBy 方法 (Window 物件)

透過指定的相對數量捲動視窗。

### \[JavaScript\]

```javascript
scrollBy( dx, dy );
```

### \[VBScript\]

```vbscript
scrollBy dx, dy
```

## 參數

`dx`

指定水平捲動量 (以欄為單位)。

`dy`

指定垂直捲動量 (以行為單位)。

## 備註

如果 Window 物件不是 EmEditor 視窗，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會向下捲動 10 行。游標不會移動。

```javascript
scrollBy( 0, 10 );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
