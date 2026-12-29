# GetLines 메서드 (Document 개체)

문서의 줄 수를 검색합니다.

### \[JavaScript\]

```javascript
nLines = document.GetLines( [ nFlags ] );
```

### \[VBScript\]

```vbscript
nLines = document.GetLines( [ nFlags ] )
```

## 매개 변수

`nFlags`

선택 사항입니다. 다음 값을 지정할 수 있습니다. 값을 지정하지 않으면 논리 좌표가 지정됩니다.

|     |     |
| --- | --- |
| eeGetLineView | 보기 좌표를 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 문서의 줄 수와, 긴 줄이 줄 바꿈되었을 때의 화면상 줄 수를 표시합니다.

```javascript
alert( document.GetLines() + ", " + document.GetLines( eeGetLineView ) );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
