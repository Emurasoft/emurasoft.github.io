# EndOfDocument 메서드 (Selection 개체)

커서를 문서의 끝으로 이동합니다.

### \[JavaScript\]

```javascript
document.selection.EndOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.EndOfDocument [ bExtend ]
```

## 매개 변수

`bExtend`

선택 사항입니다. 이동한 텍스트를 축소할지 여부를 지정합니다. 기본값은 false이며 이동한 텍스트는 축소됩니다.

## 예시

### \[JavaScript\]

다음 예시는 문서의 끝에 한 줄을 추가합니다.

```javascript
document.selection.EndOfDocument();
document.writeln( "The end" );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
