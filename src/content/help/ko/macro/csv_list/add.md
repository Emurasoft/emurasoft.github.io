# Add 메서드 (CsvList 컬렉션)

목록의 끝에 CSV 형식을 추가합니다.

### \[JavaScript\]

```javascript
list.Add( strName, strDelimiter );
```

### \[VBScript\]

```vbscript
list.Add strName, strDelimiter
```

## 매개 변수

`strName`

이름을 지정합니다. 이름은 1자에서 39자 사이여야 합니다.

`strDelimiter`

구분 기호를 지정합니다. 구분 기호는 1자에서 39자 사이여야 합니다.

## 참고

컬렉션에는 최대 64개의 항목을 포함할 수 있습니다.

변경 내용은 컬렉션을 Editor 개체의 [`CsvList` 속성](../editor/csv_list)에 할당할 때만 저장됩니다.

## 예시

### \[JavaScript\]

다음 예시는 세로 막대를 사용하는 CSV 형식을 추가합니다.

```javascript
csvs = editor.CsvList;
csvs.Add( "Vertical bar", "|" );
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
