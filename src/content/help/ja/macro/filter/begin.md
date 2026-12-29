# Begin プロパティ (Filter オブジェクト)

各行の検索する部分の、最初の文字の位置を指定します。行の最初の文字は 1 です。値が 0 の場合は、各行の末尾の文字だけが検索され、[`End`](end) には、検索する文字数に 1 を加えた値を指定します。[`Column`](column) プロパティが -1 の場合にだけ使用されます。

### \[JavaScript\]

```javascript
n = item.Begin;
item.Begin = n;
```

### \[VBScript\]

```vbscript
n = item.Begin
item.Begin = n
```

## 例

### \[JavaScript\]

次の例では、最初の 5 文字に「an」を含む行だけを表示します。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "an", true );
fs.Item( 1 ).Column = -1;
fs.Item( 1 ).Begin = 1;
fs.Item( 1 ).End = 6;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
