# Item プロパティ (CsvList コレクション)

指定したインデックスの [Csv オブジェクト](../csv/index) を取得します。

### \[JavaScript\]

```javascript
csv = editor.CsvList.Item( Index );
```

### \[VBScript\]

```vbscript
Set csv = editor.CsvList.Item( Index )
```

## パラメーター

`Index`

Csv オブジェクトのインデックスを 1 から始まる整数として指定します。

## 例

### \[JavaScript\]

```javascript
alert( "Name for the first Csv object: " + editor.CsvList.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "Name for the first Csv object: " & editor.CsvList.Item(1).Name
```

## バージョン

EmEditor Professional Version 19.4 以上で利用できます。
