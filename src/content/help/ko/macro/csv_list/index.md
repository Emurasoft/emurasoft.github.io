# CsvList 컬렉션

CsvList 컬렉션은 [`Csv` 개체](../csv/index)의 컬렉션을 제공합니다.

## 속성

| 속성 | 설명 |
| --- | --- |
| [`Count`](count) | Csv 개체의 수를 검색합니다. |
| [`Item`](item) | 지정한 인덱스의 [`Csv` 개체](../csv/index)를 검색합니다. |

## 메서드

| 메서드 | 설명 |
| --- | --- |
| [`Add`](add) | 목록의 끝에 CSV 형식을 추가합니다. |
| [`Insert`](insert) | 목록의 지정한 위치에 CSV 형식의 복사본을 삽입합니다. |
| [`Remove`](remove) | 목록에서 CSV 형식을 제거합니다. |
| [`Reset`](reset) | CSV 형식의 목록을 기본값으로 되돌립니다. |

## 참고

컬렉션에 대한 변경 내용은 해당 `Csv` 개체의 속성에 대한 변경 내용을 포함하여 컬렉션을 Editor 개체의 [`CsvList` 속성](../editor/csv_list)에 할당할 때만 저장됩니다(예: `editor.CsvList = csvs;`).

## 예시

### \[JavaScript\]

```javascript
csvs = new Enumerator( editor.CsvList );
for( ; !csvs.atEnd(); csvs.moveNext() ){
item = csvs.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In editor.CsvList
alert item.Name
Next
```

## 버전

EmEditor Professional 버전 19.4 이상에서 지원됩니다.

```{toctree}
:hidden:
:maxdepth: 1
add
count
insert
item
remove
reset
```
