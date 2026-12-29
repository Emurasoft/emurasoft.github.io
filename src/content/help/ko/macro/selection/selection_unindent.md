# UnIndent 메서드 (Selection 개체)

선택한 텍스트에서 지정한 들여쓰기 수준만큼 들여쓰기를 제거합니다.

### \[JavaScript\]

```javascript
document.selection.UnIndent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.UnIndent [ nCount ]
```

## 매개 변수

`nCount`

선택 사항입니다. 들여쓰기 수준의 수를 지정합니다. 기본값은 1입니다. 음수이면 이 메서드는 [**Indent** 메서드](selection_indent)처럼 작동합니다. 0이면 1처럼 작동합니다.

## 예시

### \[JavaScript\]

다음 예시는 문서 전체에서 들여쓰기를 한 수준 제거합니다.

```javascript
document.selection.SelectAll();
document.selection.UnIndent();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
