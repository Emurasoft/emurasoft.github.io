# Item 속성 (CsvList 컬렉션)

지정한 인덱스의 [`Csv` 개체](../csv/index)를 검색합니다.

### \[JavaScript\]

```javascript
doc = editor.CsvList.Item( Index );
```

### \[VBScript\]

```vbscript
Set doc = editor.CsvList.Item( Index )
```

## 매개 변수

`Index`

Csv 개체의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

```javascript
alert( "Name for the first Csv object: " + editor.CsvList.Item(1).Name );
```

### \[VBScript\]

```vbscript
alert "Name for the first Csv object: " & editor.CsvList.Item(1).Name
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
