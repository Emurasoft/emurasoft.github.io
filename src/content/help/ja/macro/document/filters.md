# filters プロパティ (Document オブジェクト)

[Filters コレクション](../filters/index) を取得、または設定します。

### \[JavaScript\]

```javascript
fs = document.filters;
document.filters = fs;
```

### \[VBScript\]

```vbscript
Set fs = document.filters
document.filters = fs
```

## 解説

このプロパティは、フィルターのコピーを返します。コレクションを変更した後は、このプロパティにもう一度代入してください。

## 例

### \[JavaScript\]

次の例では、「apple」を含み、「10」を含まない行だけを表示します。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "10", true, 0, eeFindNegative );
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
