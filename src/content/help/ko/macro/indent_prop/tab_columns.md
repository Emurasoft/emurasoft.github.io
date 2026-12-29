# TabColumns 속성 (IndentProp 개체)

탭의 너비를 문자 수로 지정합니다. [**탭/들여쓰기** 대화 상자](../../dlg/properties/general/indent/index)의 **탭 열** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.TabColumns;
object.TabColumns = n;
```

### \[VBScript\]

```vbscript
n = object.TabColumns
object.TabColumns = n
```

## 참고

값은 1부터 255까지 지정할 수 있습니다. 이 범위를 벗어난 값을 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
