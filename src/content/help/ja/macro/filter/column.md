# Column プロパティ (Filter オブジェクト)

検索する場所を指定します。CSV の列を検索する場合は列番号、行全体を検索する場合は 0、[`Begin`](begin) プロパティと [`End`](end) プロパティの間の部分を検索する場合は -1 を指定します。

### \[JavaScript\]

```javascript
n = item.Column;
item.Column = n;
```

### \[VBScript\]

```vbscript
n = item.Column
item.Column = n
```

## 例

### \[JavaScript\]

次の例では、CSV 文書の行のうち、2 列目に「Rome」を含む行だけを表示します。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "Rome", true );
fs.Item( 1 ).Column = 2;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
