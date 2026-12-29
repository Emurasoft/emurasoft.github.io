# QuotationMark 属性 (Csv 对象)

检索或设置当前 Csv 对象的引号标记。该值必须是单个字符。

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

## 示例

### \[JavaScript\]

下面的示例显示第一个 CSV 格式的引号。

```javascript
alert( editor.CsvList.Item( 1 ).QuotationMark );
```

## 版本

支持 EmEditor 20.1 或之后的版本。
