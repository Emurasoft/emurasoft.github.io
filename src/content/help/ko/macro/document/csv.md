# Csv 속성 (Document 개체)

[`Csv` 개체](../csv/index)를 검색합니다.

### \[JavaScript\]

```javascript
mycsv = document.Csv;
```

### \[VBScript\]

```vbscript
Set mycsv = document.Csv
```

## 예시

### \[JavaScript\]

다음 예시는 현재 CSV 형식의 이름과 구분 기호를 표시합니다.

```javascript
mycsv = document.Csv;
alert( mycsv.Name + ": " + mycsv.Delimiter );
```

## 버전

EmEditor Professional 버전 15.2 이상에서 지원됩니다.
