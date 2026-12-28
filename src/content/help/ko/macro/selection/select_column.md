# SelectColumn 메서드 (Selection 개체)

CSV 모드에서 지정한 열을 선택합니다.

### \[JavaScript\]

```javascript
document.selection.SelectColumn( iColumn [, iColumn2 [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.SelectColumn iColumn [, iColumn2 [, nFlags ] ]
```

## 매개 변수

`iColumn`

선택할 첫 번째 열의 1부터 시작하는 인덱스를 지정합니다.

`iColumn2`

선택 사항입니다. 선택할 마지막 열의 1부터 시작하는 인덱스를 지정합니다. 0을 지정하거나 생략하면 `iColumn` 열만 선택됩니다.

`nFlags`

선택 사항입니다. 0 또는 다음 값을 지정합니다.

|     |     |
| --- | --- |
| eeNoHeadings | 선택 영역에서 제목을 제외합니다. |

## 반환 값

이 메서드는 값을 반환하지 않습니다.

## 예시

### \[JavaScript\]

다음 예시는 CSV 문서의 열 1과 열 2를 선택합니다.

```javascript
document.selection.SelectColumn( 1, 2 );
```

## 버전

EmEditor Professional 버전 21.0 이상에서 지원됩니다.
