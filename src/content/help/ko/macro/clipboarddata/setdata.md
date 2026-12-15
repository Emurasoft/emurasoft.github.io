# setData 메서드 (clipboardData 개체)

클립보드에 지정된 형식의 데이터를 할당합니다.

### \[JavaScript\]

```javascript
bSuccess = clipboardData.setData( sDataFormat, sData[, iPos] );
```

### \[VBScript\]

```vbscript
bSuccess = clipboardData.setData( sDataFormat, sData[, iPos] )
```

## 매개 변수

`sDataFormat`

다음 데이터 형식 값 중 하나를 문자열로 지정합니다.

|  |  |
| --- | --- |
| Text | 텍스트 형식을 지정합니다. |
| LineText | 줄 텍스트 형식을 지정합니다. |
| BoxText | 박스 텍스트 형식을 지정합니다. |
| Cell | 셀 형식을 지정합니다. |

`sData`

텍스트 데이터를 문자열로 지정합니다.

`iPos`

선택 사항입니다. 이전 클립보드 데이터를 설정하려는 경우 클립보드 기록 내의 위치를 지정합니다. 데이터는 이 위치에 삽입되고, 이전 데이터는 다음 위치로 이동합니다. 0이거나 생략하면 데이터가 현재 데이터가 됩니다.

## 예시

### \[JavaScript\]

```javascript
clipboardData.setData("Text", "Hello!");
```

### \[VBScript\]

```vbscript
clipboardData.setData "Text", "Hello!"
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
