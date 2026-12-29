# TextLength 속성 (Selection 개체)

선택한 텍스트의 길이를 검색합니다. 길이가 UTF-16 문자 단위로 0x7fffffff를 초과하면 속성은 그 길이로 잘립니다.

### \[JavaScript\]

```javascript
len = document.selection.TextLength;
```

### \[VBScript\]

```vbscript
len = document.selection.TextLength
```

## 참고

개행 문자도 포함됩니다. CR+LF는 두 문자로 셉니다.

## 예시

### \[JavaScript\]

다음 예시는 선택한 텍스트의 글자 수를 상태 표시줄에 표시합니다.

```javascript
status = document.selection.TextLength + " characters";
```

## 버전

EmEditor Professional 버전 26.1 이상에서 지원됩니다.
