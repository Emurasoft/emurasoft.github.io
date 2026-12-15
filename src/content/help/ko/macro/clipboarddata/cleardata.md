# clearData 메서드 (clipboardData 개체)

클립보드에서 지정한 데이터 형식 또는 사용 가능한 모든 형식을 제거합니다.

### \[JavaScript\]

```javascript
clipboardData.clearData( [ sDataFormat, [ iPos ] ] );
```

### \[VBScript\]

```vbscript
clipboardData.clearData [ sDataFormat, [ iPos ] ]
```

## 매개 변수

`sDataFormat`

선택 사항입니다. 다음 데이터 형식 값 중 하나를 문자열로 지정합니다. 생략하면 사용 가능한 모든 형식이 제거됩니다.

|  |  |
| --- | --- |
| Text | 텍스트를 포함한 모든 형식을 제거합니다. |
| LineText | 줄 텍스트 형식을 제거합니다. |
| BoxText | 박스 텍스트 형식을 제거합니다. |

`iPos`

선택 사항입니다. 이전 클립보드 데이터를 제거하려는 경우 클립보드 기록 내의 위치를 지정합니다. 0이거나 생략하면 현재 데이터가 제거됩니다. 이 위치에 데이터가 없으면 오류가 발생합니다.

## 예시

### \[JavaScript\]

```javascript
clipboardData.clearData();
```

### \[VBScript\]

```vbscript
clipboardData.clearData
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
