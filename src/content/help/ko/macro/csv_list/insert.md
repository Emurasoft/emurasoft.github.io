# Insert 메서드 (CsvList 컬렉션)

목록의 지정한 위치에 CSV 형식의 복사본을 삽입합니다.

### \[JavaScript\]

```javascript
list.Insert( Index, obj );
```

### \[VBScript\]

```vbscript
list.Insert Index, obj
```

## 매개 변수

`Index`

항목의 인덱스를 1부터 시작하는 정수로 지정합니다. 맨 위에 삽입하려면 1을, 끝에 추가하려면 `Count` + 1을 지정합니다.

`obj`

[`Csv` 개체](../csv/index)를 지정합니다. 개체의 복사본이 삽입됩니다. 다른 개체를 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 CSV 형식의 복사본을 목록의 끝에 추가하고 이름을 변경합니다.

```javascript
csvs = editor.CsvList;
csvs.Insert( csvs.Count + 1, csvs.Item( 1 ) );
csvs.Item( csvs.Count ).Name = "My format";
editor.CsvList = csvs;
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.
