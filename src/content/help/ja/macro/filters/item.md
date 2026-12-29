# Item プロパティ (Filters コレクション)

指定したインデックスの [Filter オブジェクト](../filter/index) を取得します。

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## パラメーター

`Index`

アイテムのインデックスを 1 から始まる整数として指定します。

## 例

### \[JavaScript\]

次の例では、すべてのフィルターの文字列を表示します。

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
