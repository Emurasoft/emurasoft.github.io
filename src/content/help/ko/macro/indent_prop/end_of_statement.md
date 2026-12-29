# EndOfStatement 속성 (IndentProp 개체)

구문의 끝을 나타내는 문자를 지정합니다. [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **구문의 끝** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
s = object.EndOfStatement;
object.EndOfStatement = s;
```

### \[VBScript\]

```vbscript
s = object.EndOfStatement
object.EndOfStatement = s
```

## 참고

값은 [RegExp](reg_exp) 속성에 따라 다릅니다. RegExp가 `false`이면 문자열의 첫 번째 문자만 사용됩니다. RegExp가 `true`이면 문자열 전체가 정규식으로 사용되며, 최대 511자까지 지정할 수 있습니다. 이 속성을 설정하기 전에 RegExp 속성을 설정하십시오.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.EndOfStatement = ";";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
