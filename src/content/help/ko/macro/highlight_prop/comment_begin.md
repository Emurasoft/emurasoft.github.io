# CommentBegin 속성 (HighlightProp 개체)

한 줄 이상의 주석을 시작하는 문자열을 지정합니다. 구성 속성의 [**강조 표시 (2)** 페이지](../../dlg/properties/highlight2/index)에 있는 **주석** 그룹 상자 - **시작** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
str = object.CommentBegin;
object.CommentBegin = str;
```

### \[VBScript\]

```vbscript
str = object.CommentBegin
object.CommentBegin = str
```

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Highlight.CommentBegin = "/*";
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
