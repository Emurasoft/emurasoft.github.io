# Enabled プロパティ (Filter オブジェクト)

このフィルターが有効かどうかを指定します。

### \[JavaScript\]

```javascript
b = item.Enabled;
item.Enabled = b;
```

### \[VBScript\]

```vbscript
b = item.Enabled
item.Enabled = b
```

## 例

### \[JavaScript\]

次の例では、最初のフィルターを一覧に残したまま、オフにします。

```javascript
fs = document.filters;
fs.Item( 1 ).Enabled = false;
document.filters = fs;
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
