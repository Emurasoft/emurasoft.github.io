# ChangeCase 메서드 (Selection 개체)

선택한 텍스트의 대/소문자를 변경합니다.

### \[JavaScript\]

```javascript
document.selection.ChangeCase( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.ChangeCase nFlags
```

## 매개 변수

`nFlags`

다음 값 중 하나를 지정합니다.

|     |     |
| --- | --- |
| eeCaseLowerCase | 대문자를 소문자로 변환합니다. |
| eeCaseUpperCase | 소문자를 대문자로 변환합니다. |
| eeCaseCapitalize | 각 단어의 첫 글자를 대문자로 변환합니다(EmEditor Professional 버전 4.10 이상). |

## 예시

### \[JavaScript\]

다음 예시는 문서에 있는 각 단어의 첫 글자를 대문자로 변경합니다.

```javascript
document.selection.SelectAll();
document.selection.ChangeCase( eeCaseCapitalize );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
