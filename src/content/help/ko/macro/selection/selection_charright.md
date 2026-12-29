# CharRight 메서드 (Selection 개체)

커서를 지정한 문자 수만큼 오른쪽으로 이동합니다.

### \[JavaScript\]

```javascript
document.selection.CharRight( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.CharRight [ bExtend [, nCount ] ]
```

## 매개 변수

`bExtend`

선택 사항입니다. 이동한 텍스트를 축소할지 여부를 지정합니다. 기본값은 false이며 이동한 텍스트는 축소됩니다.

`nCount`

선택 사항입니다. 오른쪽으로 이동할 문자 수를 지정합니다. 기본값은 1입니다. 음수이면 이 메서드는 [**CharLeft** 메서드](selection_charleft)처럼 작동합니다. 0이면 1처럼 작동합니다.

## 예시

### \[JavaScript\]

다음 예시는 다음 다섯 글자를 선택합니다.

```javascript
document.selection.CharRight( true, 5 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
