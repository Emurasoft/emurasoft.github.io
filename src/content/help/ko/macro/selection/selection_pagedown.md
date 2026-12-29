# PageDown 메서드 (Selection 개체)

문서에서 커서를 지정한 페이지 수만큼 아래로 이동합니다.

### \[JavaScript\]

```javascript
document.selection.PageDown( [ bExtend [, nCount ] ] );
```

### \[VBScript\]

```vbscript
document.selection.PageDown [ bExtend [, nCount ] ]
```

## 매개 변수

`bExtend`

선택 사항입니다. 이동한 텍스트를 축소할지 여부를 지정합니다. 기본값은 false이며 이동한 텍스트는 축소됩니다.

`nCount`

선택 사항입니다. 아래로 이동할 페이지 수를 지정합니다. 기본값은 1입니다. 음수이면 이 메서드는 [**PageUp** 메서드](selection_pageup)처럼 작동합니다. 0이면 1처럼 작동합니다.

## 예시

### \[JavaScript\]

다음 예시는 커서를 두 페이지 아래로 이동합니다.

```javascript
document.selection.PageDown( false, 2 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
