# StartOfDocument 메서드 (Selection 개체)

커서를 문서의 처음으로 이동합니다.

### \[JavaScript\]

```javascript
document.selection.StartOfDocument( [ bExtend ] );
```

### \[VBScript\]

```vbscript
document.selection.StartOfDocument [ bExtend ]
```

## 매개 변수

`bExtend`

선택 사항입니다. 이동한 텍스트를 축소할지 여부를 지정합니다. 기본값은 false이며 이동한 텍스트는 축소됩니다.

## 예시

### \[JavaScript\]

다음 예시는 문서의 시작 부분에 한 줄을 삽입합니다.

```javascript
document.selection.StartOfDocument();
document.writeln( "Title" );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
