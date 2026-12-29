# Print 속성 (Config 개체)

[PrintProp 개체](../print_prop/index)를 검색합니다.

### \[JavaScript\]

```javascript
obj = object.Print;
```

### \[VBScript\]

```vbscript
Set obj = object.Print
```

## 예시

### \[JavaScript\]

다음 예시는 줄 번호도 인쇄하도록 설정합니다.

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
