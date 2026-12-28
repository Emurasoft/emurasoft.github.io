# IsEmpty プロパティ (Selection オブジェクト)

選択範囲が空かどうかを示します。

### \[JavaScript\]

```javascript
bEmpty = document.selection.IsEmpty;
```

### \[VBScript\]

```vbscript
bEmpty = document.selection.IsEmpty
```

## 例

### \[JavaScript\]

次の例では、何も選択されていない場合に、カーソル位置の単語を選択します。

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
```

## バージョン

EmEditor Professional Version 4.00 以上で利用できます。
