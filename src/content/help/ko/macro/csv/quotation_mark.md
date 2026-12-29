# QuotationMark 속성 (Csv 개체)

현재 Csv 개체의 따옴표를 검색하거나 설정합니다. 값은 한 문자여야 합니다.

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

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 따옴표를 표시합니다.

```javascript
alert( editor.CsvList.Item( 1 ).QuotationMark );
```

## 버전

EmEditor Professional 버전 20.1 이상에서 지원됩니다.
