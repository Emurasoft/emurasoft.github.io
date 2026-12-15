# DeleteLeft 메서드 (Selection 개체)

선택한 텍스트를 삭제합니다. 선택 영역이 비어 있으면 커서 왼쪽의 지정한 수의 문자를 삭제합니다.

### \[JavaScript\]

```javascript
document.selection.DeleteLeft( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.DeleteLeft [ nCount ]
```

## 매개 변수

`nCount`

선택 사항입니다. 커서 왼쪽에서 삭제할 문자 수를 지정합니다. 기본값은 1입니다. 음수이면 이 메서드는 [**Delete** 메서드](selection_delete)처럼 작동합니다. 0이면 1처럼 작동합니다.

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
