# Remove メソッド (Filters コレクション)

フィルターを一覧から削除します。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## パラメーター

`Index`

アイテムのインデックスを １ から始まる整数として指定します。

## 例

### \[JavaScript\]

次の例では、最後のフィルターを削除します。

```javascript
fs = document.filters;
if( fs.Count > 0 ) {
	fs.Remove( fs.Count );
	document.filters = fs;
}
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
