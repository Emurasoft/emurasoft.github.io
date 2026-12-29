# Delimiter プロパティ (Csv オブジェクト)

現在の Csv オブジェクトの区切り文字を取得、または設定します。区切り文字は 1 ～ 39 文字にする必要があります。

### \[JavaScript\]

```javascript
s = object.Delimiter;
object.Delimiter = s;
```

### \[VBScript\]

```vbscript
s = object.Delimiter
object.Delimiter = s
```

## 例

### \[JavaScript\]

次の例では、すべての CSV フォーマットの名前と区切り文字の一覧を、アウトプット バーに表示します。

```javascript
OutputBar.Visible = true;
csvs = editor.CsvList;
for( i = 1; i <= csvs.Count; i++ ) {
	OutputBar.writeln( csvs.Item( i ).Name + ": " + csvs.Item( i ).Delimiter );
}
```

## バージョン

EmEditor Professional Version 15.2 以上で利用できます。
