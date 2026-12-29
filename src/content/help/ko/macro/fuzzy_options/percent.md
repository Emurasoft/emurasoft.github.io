# Percent 속성 (FuzzyOptions 개체)

일치하는 문자열이 얼마나 유사해야 하는지를 50부터 100까지의 백분율로 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
n = obj.Percent;
obj.Percent = n;
```

### \[VBScript\]

```vbscript
n = obj.Percent
obj.Percent = n
```

## 참고

값은 50부터 100까지여야 합니다. 기본값은 75입니다.

## 예시

### \[JavaScript\]

다음 예시는 매우 유사한 문자열만 찾게 합니다.

```javascript
fz = editor.FuzzyOptions;
fz.Percent = 90;
fz.Save();
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
