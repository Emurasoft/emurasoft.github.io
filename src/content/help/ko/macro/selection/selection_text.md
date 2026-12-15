# Text 속성 (Selection 개체)

선택한 텍스트를 검색하거나 커서 위치에 문자열을 삽입합니다. 텍스트를 검색할 때 텍스트가 너무 길면 속성이 실패합니다. 지원되는 최대 길이는 UTF-16 문자 단위로 V8을 사용할 때 0x19fffffe이고, 그 외에는 0x3ffffffe입니다.

### \[JavaScript\]

```javascript
str = document.selection.Text;
document.selection.Text = str;
```

### \[VBScript\]

```vbscript
str = document.selection.Text
document.selection.Text = str
```

## 예시

### \[JavaScript\]

```javascript
str = document.selection.Text;
alert( "The selected text is " + str );
document.selection.Text = "Hello";
```

### \[VBScript\]

```vbscript
str = document.selection.Text
alert "The selected text is " & str
document.selection.Text = "Hello"
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
