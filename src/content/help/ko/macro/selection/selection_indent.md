# Indent 메서드 (Selection 개체)

선택한 줄을 지정한 들여쓰기 수준만큼 들여씁니다.

### \[JavaScript\]

```javascript
document.selection.Indent( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.Indent [ nCount ]
```

## 매개 변수

`nCount`

선택 사항입니다. 들여쓰기 수준의 수를 지정합니다. 기본값은 1입니다. 음수이면 이 메서드는 [**UnIndent** 메서드](selection_unindent)처럼 작동합니다. 0이면 1처럼 작동합니다.

## 예시

### \[JavaScript\]

다음 예시는 문서 전체를 들여 씁니다.

```javascript
document.selection.SelectAll();
document.selection.Indent();
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
