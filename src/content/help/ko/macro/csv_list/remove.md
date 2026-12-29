# Remove 메서드 (CsvList 컬렉션)

목록에서 CSV 형식을 제거합니다.

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 참고

변경 내용은 컬렉션을 Editor 개체의 [`CsvList` 속성](../editor/csv_list)에 할당할 때만 저장됩니다.

## 예시

### \[JavaScript\]

다음 예시는 마지막 CSV 형식을 제거합니다.

```javascript
csvs = editor.CsvList;
csvs.Remove( csvs.Count );
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
