# QuotationMark プロパティ (Csv オブジェクト)

現在の Csv オブジェクトの引用符文字を取得、または設定します。値は 1 文字にする必要があります。

### \[JavaScript\]

```javascript
ch = object.QuotationMark;
object.QuotationMark = ch;
```

### \[VBScript\]

```vbscript
ch = object.QuotationMark
object.QuotationMark = ch
```

## 例

### \[JavaScript\]

次の例では、最初の CSV フォーマットの引用符を表示します。

```javascript
alert( editor.CsvList.Item( 1 ).QuotationMark );
```

## バージョン

EmEditor Professional Version 20.1 以上で利用できます。
