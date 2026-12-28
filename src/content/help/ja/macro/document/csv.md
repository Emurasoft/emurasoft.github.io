# Csv プロパティ (Document オブジェクト)

[Csv オブジェクト](../csv/index) を取得します。

### \[JavaScript\]

```javascript
mycsv = document.Csv;
```

### \[VBScript\]

```vbscript
Set mycsv = document.Csv
```

## 例

### \[JavaScript\]

次の例では、現在の CSV フォーマットの名前と区切り文字を表示します。

```javascript
mycsv = document.Csv;
alert( mycsv.Name + ": " + mycsv.Delimiter );
```

## バージョン

EmEditor Professional Version 15.2 以上で利用できます。
