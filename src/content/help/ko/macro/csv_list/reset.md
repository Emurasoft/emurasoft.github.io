# Reset 메서드 (CsvList 컬렉션)

CSV 형식의 목록을 기본값으로 되돌립니다.

### \[JavaScript\]

```javascript
list.Reset();
```

### \[VBScript\]

```vbscript
list.Reset
```

## 참고

변경 내용은 컬렉션을 Editor 개체의 [`CsvList` 속성](../editor/csv_list)에 할당할 때만 저장됩니다.

## 예시

### \[JavaScript\]

다음 예시는 EmEditor의 CSV 형식을 기본값으로 되돌립니다.

```javascript
csvs = editor.CsvList;
csvs.Reset();
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
