# MoveColumn 메서드 (Document 개체)

CSV 모드에서 지정한 열을 이동하거나 복사합니다.

### \[JavaScript\]

```javascript
document.MoveColumn( iColumn1, iColumn2, iColumnTo [ , nFlags ] );
```

### \[VBScript\]

```vbscript
document.MoveColumn iColumn1, iColumn2, iColumnTo [ , nFlags ]
```

## 매개 변수

`iColumn1`

이동하거나 복사할 첫 번째 열을 지정합니다. 열 번호는 1부터 시작합니다.

`iColumn2`

이동하거나 복사할 마지막 열을 지정합니다.

`iColumnTo`

열을 이동하거나 복사할 위치를 지정합니다. 열은 이 열의 앞으로 이동하거나 복사됩니다.

`nFlags`

다음 값 중 하나를 지정할 수 있습니다. 생략하면 eeColumnMove가 사용됩니다.

| 값 | 의미 |
| --- | --- |
| eeColumnMove | `iColumn1`부터 `iColumn2`까지의 열을 `iColumnTo` 앞으로 이동합니다. |
| eeColumnCopy | `iColumn1`부터 `iColumn2`까지의 열을 `iColumnTo` 앞에 복사합니다. |

## 예시

다음 예시는 열 3을 왼쪽 끝으로 이동합니다.

### \[JavaScript\]

```javascript
document.MoveColumn( 3, 3, 1 );
```

### \[VBScript\]

```vbscript
document.MoveColumn 3, 3, 1
```

## 버전

EmEditor Professional 버전 19.7 이상에서 지원됩니다.
