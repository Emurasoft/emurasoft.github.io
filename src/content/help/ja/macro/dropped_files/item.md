# Item プロパティ (DroppedFiles コレクション)

指定したインデックスのファイル名を取得します。

### \[JavaScript\]

```javascript
str = DroppedFiles.Item( Index );
```

### \[VBScript\]

```vbscript
str = DroppedFiles.Item( Index )
```

## パラメーター

`Index`

ドロップされたファイルのインデックスを 1 から始まる整数として指定します。

## 例

### \[JavaScript\]

次の例では、ドロップされたファイルのうち、拡張子が .txt のファイルを開きます。\[ファイルがドロップされた時\] イベントで実行してください。

```javascript
for( i = 1; i <= DroppedFiles.Count; i++ ) {
	strFile = DroppedFiles.Item( i );
	if( /\.txt$/i.test( strFile ) ) {
		editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
	}
}
```

## バージョン

EmEditor Professional Version 8.00 以上で利用できます。
