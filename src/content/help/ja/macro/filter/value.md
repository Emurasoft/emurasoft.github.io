# Value プロパティ (Filter オブジェクト)

検索する文字列を指定します。

### \[JavaScript\]

```javascript
s = item.Value;
item.Value = s;
```

### \[VBScript\]

```vbscript
s = item.Value
item.Value = s
```

## 例

### \[JavaScript\]

次の例では、文書のすべてのフィルターの文字列を表示します。

```javascript
fs = document.filters;
str = "";
for( i = 1; i <= fs.Count; i++ ) {
	str += fs.Item( i ).Value + "\r\n";
}
alert( str );
```

## バージョン

EmEditor Professional Version 16.0 以上で利用できます。
