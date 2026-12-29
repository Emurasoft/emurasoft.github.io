# Remove メソッド (NoWrapList コレクション)

単語を一覧から削除します。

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

アイテムのインデックスを 1 から始まる整数として、またはアイテムの名前を文字列 (大文字と小文字を区別しない) として指定します。

## 例

### \[JavaScript\]

次の例では、単語を追加し、削除します。

```javascript
cfg = document.Config;
cfg.NoWrap.List.Add( "New York", true );
cfg.NoWrap.List.Remove( "New York" );
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
