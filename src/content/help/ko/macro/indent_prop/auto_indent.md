# AutoIndent 속성 (IndentProp 개체)

새 줄을 이전 줄과 같은 들여쓰기로 시작할지 여부를 지정합니다. [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **자동 들여쓰기 활성화** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.AutoIndent;
object.AutoIndent = b;
```

### \[VBScript\]

```vbscript
b = object.AutoIndent
object.AutoIndent = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.AutoIndent = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
