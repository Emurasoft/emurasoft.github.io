# InsertDate 메서드 (Selection 개체)

현재 시간과 날짜를 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.InsertDate( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertDate nFlags
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eeDateTimeDate | 시간 다음에 공백, 그 다음에 날짜를 지정합니다. |
| eeDateDateTime | 날짜 다음에 공백, 그 다음에 시간을 지정합니다. |

## 참고

시간과 날짜에 사용되는 형식은 사용자 지정 대화 상자의 [**서식** 페이지](../../dlg/customize/format/index)에서 구성할 수 있습니다. **시스템 형식 사용** 체크 박스를 설정하면 Windows에서 구성한 형식이 사용됩니다.

## 예시

### \[JavaScript\]

다음 예시는 날짜와 시간을 삽입합니다.

```javascript
document.selection.InsertDate( eeDateDateTime );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
