# RegExp 속성 (IndentProp 개체)

[`Begin`](begin), [`End`](end) 및 [`EndOfStatement`](end_of_statement) 속성을 정규식으로 취급할지 여부를 지정합니다. [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **정규식 사용** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.RegExp;
object.RegExp = b;
```

### \[VBScript\]

```vbscript
b = object.RegExp
object.RegExp = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.RegExp = false;
cfg.Save();
```

## 버전

EmEditor Professional 버전 9.00 이상에서 지원됩니다.
