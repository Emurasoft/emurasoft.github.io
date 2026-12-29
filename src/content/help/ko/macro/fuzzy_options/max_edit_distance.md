# MaxEditDistance 속성 (FuzzyOptions 개체)

일치하는 문자열에 허용되는 다른 문자의 최대 개수를 1부터 5까지의 값으로 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
n = obj.MaxEditDistance;
obj.MaxEditDistance = n;
```

### \[VBScript\]

```vbscript
n = obj.MaxEditDistance
obj.MaxEditDistance = n
```

## 참고

값은 1부터 5까지여야 합니다. 기본값은 2입니다.

## 예시

### \[JavaScript\]

다음 예시는 다른 문자를 하나만 허용합니다.

```javascript
fz = editor.FuzzyOptions;
fz.MaxEditDistance = 1;
fz.Save();
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
