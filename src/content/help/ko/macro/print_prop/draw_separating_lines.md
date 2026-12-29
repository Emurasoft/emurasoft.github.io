# DrawSeparatingLines 속성 (PrintProp 개체)

머리글과 본문 사이, 본문과 바닥글 사이에 선을 넣을지 여부를 지정합니다. 구성 속성의 [**인쇄** 페이지](../../dlg/properties/print/index)에 있는 **구분선 그리기** 체크 박스에 해당합니다.

### \[JavaScript\]

```javascript
b = object.DrawSeparatingLines;
object.DrawSeparatingLines = b;
```

### \[VBScript\]

```vbscript
b = object.DrawSeparatingLines
object.DrawSeparatingLines = b
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Print.DrawSeparatingLines = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
