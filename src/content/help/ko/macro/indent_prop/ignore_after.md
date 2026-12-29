# IgnoreAfter 속성 (IndentProp 개체)

정규식을 지정합니다. 이 정규식과 일치하는 줄 다음에서는 들여쓰기가 자동으로 바뀌지 않습니다. [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **(정규식) 다음 무시** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.IgnoreAfter;
object.IgnoreAfter = s;
```

### \[VBScript\]

```vbscript
s = object.IgnoreAfter
object.IgnoreAfter = s
```

## 참고

문자열은 최대 511자까지 지정할 수 있습니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.IgnoreAfter = "^\\s*//";
cfg.Save();
```

## 버전

EmEditor Professional 버전 9.00 이상에서 지원됩니다.
