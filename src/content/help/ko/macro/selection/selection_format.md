# Format 메서드 (Selection 개체)

선택 영역에서 개행 문자를 삽입하거나 삭제합니다.

### \[JavaScript\]

```javascript
document.selection.Format( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.Format nFlags
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eeFormatInsertNL | 선택 영역에서 줄 바꿈 위치에 개행 문자를 삽입합니다. |
| eeFormatDeleteNL | 선택 영역에서 줄 바꿈 위치의 개행 문자를 제거합니다. |
| eeFormatSplitLines | 개행 문자를 삽입하고 후행 공백을 제거하여 줄을 분할합니다(EmEditor Professional 버전 4.10 이상). |
| eeFormatJoinLines | 개행 문자를 제거하고 각 줄의 끝에 공백을 삽입하여 줄을 결합합니다(EmEditor Professional 버전 4.10 이상). |

## 예시

### \[JavaScript\]

다음 예시는 모든 줄을 하나로 결합합니다.

```javascript
document.selection.SelectAll();
document.selection.Format( eeFormatJoinLines );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
