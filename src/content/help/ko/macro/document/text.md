# Text 속성 (Document 개체)

문서 텍스트를 검색합니다. 텍스트가 너무 길면 속성이 실패합니다. 지원되는 최대 길이는 UTF-16 문자 단위로 V8을 사용할 때 0x19fffffe이고, 그 외에는 0x3ffffffe입니다.

### \[JavaScript\]

```javascript
str = document.Text;
```

### \[VBScript\]

```vbscript
str = document.Text
```

## 예시

### \[JavaScript\]

다음 예시는 문서의 단어 수를 표시합니다.

```javascript
words = document.Text.match( /\S+/g );
alert( words ? words.length : 0 );
```

## 버전

EmEditor Professional 버전 26.3 이상에서 지원됩니다.
