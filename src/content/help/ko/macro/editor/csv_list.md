# CsvList 속성 (Editor 개체)

[`CsvList` 컬렉션](../csv_list/index)을 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
csvs = editor.CsvList;
editor.CsvList = csvs;
```

### \[VBScript\]

```vbscript
Set csvs = editor.CsvList
editor.CsvList = csvs
```

## 참고

설정할 개체는 이 속성에서 검색한 CsvList 컬렉션이어야 합니다. 다른 개체를 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 CSV 형식의 수를 표시합니다.

```javascript
alert( editor.CsvList.Count );
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
