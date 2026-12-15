# Fuzzy 속성 (Regex 개체)

퍼지 일치 플래그를 설정하거나 검색합니다. 이 특수 플래그는 퍼지 일치를 사용하며 정규식을 사용하지 않도록 합니다. 퍼지 일치는 정규식과 함께 사용할 수 없습니다. 이 속성이 설정되어 있으면 [`Engine`](engine) 및 [`SeparateCrLf`](separate_cr_lf) 속성은 무시됩니다.

### \[JavaScript\]

```javascript
b = reg.Fuzzy;
reg.Fuzzy = b;
```

### \[VBScript\]

```vbscript
b = reg.Fuzzy;
reg.Fuzzy = b;
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
