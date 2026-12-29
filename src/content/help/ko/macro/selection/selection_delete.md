# Delete 메서드 (Selection 개체)

선택한 텍스트를 삭제합니다. 선택 영역이 비어 있으면 커서 오른쪽의 지정한 수의 문자를 삭제합니다.

### \[JavaScript\]

```javascript
document.selection.Delete( [ nCount [, bComplete ] ] );
```

### \[VBScript\]

```vbscript
document.selection.Delete [ nCount [, bComplete ] ]
```

## 매개 변수

`nCount`

선택 사항입니다. 커서 오른쪽에서 삭제할 문자 수를 지정합니다. 기본값은 1입니다. 음수이면 이 메서드는 [**DeleteLeft** 메서드](selection_deleteleft)처럼 작동합니다. 0이면 1처럼 작동합니다.

`bComplete`

선택 사항입니다. 셀 선택 모드에서 선택 영역을 완전히 삭제할지 여부를 지정합니다. 생략하면 False가 지정됩니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 줄을 삭제합니다.

```javascript
document.selection.SelectLine();
document.selection.Delete();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
