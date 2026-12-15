# CsvList 컬렉션

CsvList 컬렉션은 [`Csv` 개체](../csv/index)의 컬렉션을 제공합니다.

## 속성

|     |     |
| --- | --- |
| [`Count`](count) | Csv 개체의 수를 검색합니다. |
| [`Item`](item) | 지정한 인덱스의 [`Csv` 개체](../csv/index)를 검색합니다. |

## 메서드

|     |     |
| --- | --- |
| [`Add`](add) | 항목을 추가합니다. |
| [`Insert`](insert) | 항목을 삽입합니다. |
| [`Remove`](remove) | 항목을 제거합니다. |
| [`Reset`](reset) | 컬렉션을 재설정합니다. |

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
