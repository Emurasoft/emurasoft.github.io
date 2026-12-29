# OpenLink メソッド (Selection オブジェクト)

カーソル位置のハイパーリンクを開きます。

### \[JavaScript\]

```javascript
document.selection.OpenLink();
```

### \[VBScript\]

```vbscript
document.selection.OpenLink
```

## 例

### \[JavaScript\]

次の例では、文書の最初の Web アドレスに移動し、そのアドレスを開きます。

```javascript
document.selection.StartOfDocument();
if( document.selection.Find( "https://", eeFindNext | eeFindReplaceQuiet ) ) {
	document.selection.OpenLink();
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
