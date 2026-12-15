# InsertDate 메서드 (Selection 개체)

현재 시간과 날짜를 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.InsertDate( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertDate [ nFlags ]
```

## 매개 변수

`nFlags`

다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeDateTimeDate | 시간 다음에 공백, 그 다음에 날짜를 지정합니다. |
| eeDateDateTime | 날짜 다음에 공백, 그 다음에 시간을 지정합니다. |

## 참고

시간과 날짜에 사용되는 형식은 Windows의 **제어판**에서 **국가 및 언어 옵션**을 선택한 다음 **날짜 및 시간**을 선택하여 구성할 수 있습니다.

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
