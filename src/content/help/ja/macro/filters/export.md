# Export メソッド (Filters コレクション)

コレクションを TSV ファイルにエクスポートします。

### \[JavaScript\]

```javascript
list.Export( strFileName );
```

### \[VBScript\]

```vbscript
list.Export strFileName
```

## パラメーター

`strFileName`

TSV ファイルの完全パスを含むファイル名を指定します。

## 注意

ファイルには、各フィルターの Enabled、Value、Column、Flags、Begin、End プロパティが含まれます。ExFlags と Replace プロパティはエクスポートされません。コレクションが空の場合、エラーが発生します。

## 例

### \[JavaScript\]

```javascript
var filters = document.filters;
if( filters.Count > 0 ) {
filters.Export( "E:\\Test\\filter.tsv" );
}
```

### \[VBScript\]

```vbscript
Set filters = document.filters
If filters.Count > 0 Then
filters.Export "E:\Test\filter.tsv"
End If
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
