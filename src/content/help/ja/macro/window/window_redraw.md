# Redraw プロパティ (Window オブジェクト)

ウィンドウの再描画を行うかどうかを指定します。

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

## 解説

Window オブジェクトが EmEditor のウィンドウでない場合は、エラーが発生します。

## 例

### \[JavaScript\]

次の例では、マクロが文字列を変更する間、ウィンドウを再描画しないため、マクロが速くなります。

```javascript
Redraw = false;
for( i = 1; i <= 1000; i++ ) {
	document.writeln( i );
}
Redraw = true;
```

## バージョン

EmEditor Professional Version 5.00 以上で利用できます。
