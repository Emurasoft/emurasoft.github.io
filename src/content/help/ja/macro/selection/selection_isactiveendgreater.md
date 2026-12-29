# IsActiveEndGreater プロパティ (Selection オブジェクト)

アクティブ ポイントが選択範囲の下部と一致しているかどうかを示します。

### \[JavaScript\]

```javascript
bGreater = document.selection.IsActiveEndGreater;
```

### \[VBScript\]

```vbscript
bGreater = document.selection.IsActiveEndGreater
```

## 例

### \[JavaScript\]

次の例では、カーソルが選択範囲の始まりと終わりのどちらにあるかを表示します。

```javascript
if( document.selection.IsActiveEndGreater ) {
	alert( "End" );
}
else {
	alert( "Start" );
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
