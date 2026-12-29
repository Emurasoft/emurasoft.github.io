# match プロパティ (Regex オブジェクト)

[`Find`](find) メソッドまたは [`Replace`](replace) メソッドで見つかった最後の一致の [`Matches` コレクション](../matches/index) を取得します。一致が見つからなかった場合、このプロパティは null を返します。

### \[JavaScript\]

```javascript
matches = reg.match;
```

### \[VBScript\]

```vbscript
Set matches = reg.match
```

## 例

### \[JavaScript\]

次の例では、Find メソッドを実行した後に、一致した文字列を表示します。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Find( "apple 10" );
if( re.match ) {
	alert( re.match.Item( 0 ).Value );
}
```
