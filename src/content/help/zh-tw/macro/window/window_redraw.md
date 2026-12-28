# Redraw 屬性 (Window 物件)

在 EmEditor 中允許或禁止重繪變更。

### \[JavaScript\]

```javascript
b = Redraw;
Redraw = b;
```

### \[VBScript\]

```vbscript
b = Redraw
Redraw = b
```

## 備註

如果 Window 物件不是 EmEditor 視窗，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例在巨集變更文字期間不重新繪製視窗，因此巨集執行得更快。

```javascript
Redraw = false;
for( i = 1; i <= 1000; i++ ) {
	document.writeln( i );
}
Redraw = true;
```

## 版本

支援 EmEditor 5.00 或之後的版本。
