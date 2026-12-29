# Name プロパティ (Csv オブジェクト)

現在の Csv オブジェクトの名前を取得、または設定します。名前は 1 ～ 39 文字にする必要があります。

### \[JavaScript\]

```javascript
s = object.Name;
object.Name = s;
```

### \[VBScript\]

```vbscript
s = object.Name
object.Name = s
```

## 例

### \[JavaScript\]

次の例では、現在の文書の CSV フォーマットの名前を表示します。

```javascript
if( document.GetColumns() == 0 ) {
	alert( "Not in a CSV mode" );
}
else {
	alert( document.Csv.Name );
}
```

## バージョン

EmEditor Professional Version 15.2 以上で利用できます。
