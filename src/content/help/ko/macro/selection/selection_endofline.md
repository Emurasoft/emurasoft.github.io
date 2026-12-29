# EndOfLine 메서드 (Selection 개체)

커서를 현재 줄의 끝으로 이동합니다.

### \[JavaScript\]

```javascript
document.selection.EndOfLine( [ bExtend [, nFlags ] ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfLine [ bExtend [, nFlags ] ]
```

## 매개 변수

`bExtend`

선택 사항입니다. 이동한 텍스트를 축소할지 여부를 지정합니다. 기본값은 false이며 이동한 텍스트는 축소됩니다.

`nFlags`

선택 사항입니다. 다음 값의 조합을 지정합니다.

|     |     |
| --- | --- |
| eeLineView | 보기 줄을 지정합니다. |
| eeLineLogical | 논리 줄을 지정합니다. |

## 예시

### \[JavaScript\]

다음 예시는 현재 줄의 끝에 쉼표를 추가합니다.

```javascript
document.selection.EndOfLine( false, eeLineLogical );
document.selection.Text = ",";
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
