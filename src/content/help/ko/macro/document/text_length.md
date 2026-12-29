# TextLength 속성 (Document 개체)

문서 텍스트의 길이를 검색합니다. 문서에 0x7fffffff개를 초과하는 UTF-16 문자가 포함되어 있으면 속성은 그 길이로 잘립니다.

### \[JavaScript\]

```javascript
len = document.TextLength;
```

### \[VBScript\]

```vbscript
len = document.TextLength
```

## 참고

개행 문자도 포함됩니다. CR+LF는 두 문자로 셉니다.

## 예시

### \[JavaScript\]

다음 예시는 문서의 글자 수를 표시합니다.

```javascript
alert( document.TextLength );
```

## 버전

EmEditor Professional 버전 26.3 이상에서 지원됩니다.
