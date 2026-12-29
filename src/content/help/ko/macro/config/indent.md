# Indent 속성 (Config 개체)

[IndentProp 개체](../indent_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Indent;
```

### \[VBScript\]

```vbscript
Set obj = object.Indent
```

## 예시

### \[JavaScript\]

다음 예시는 탭 대신 공백 네 개를 사용하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Indent.IndentColumns = 4;
cfg.Indent.InsertSpaces = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
