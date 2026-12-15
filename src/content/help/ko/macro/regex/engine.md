# Engine 속성 (Regex 개체)

정규식 엔진의 종류를 설정하거나 검색합니다.

값은 다음 값 중 하나여야 합니다.

|     |     |
| --- | --- |
| 0 | 기본 정규식 엔진을 사용합니다. |
| eeExFindRegexBoost | 정규식 엔진으로 Boost.Regex를 사용합니다. |
| eeExFindRegexOnigmo | 정규식 엔진으로 Onigmo를 사용하며 Ruby 구문을 사용합니다. |
| eeExFindRegexOnigmoPerl | 정규식 엔진으로 Onigmo를 사용하며 Perl 구문을 사용합니다. |

### \[JavaScript\]

```javascript
n = reg.Engine;
reg.Engine = n;
```

### \[VBScript\]

```vbscript
n = reg.Engine;
reg.Engine = n;
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
