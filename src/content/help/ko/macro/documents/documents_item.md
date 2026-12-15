# Item 속성 (Documents 컬렉션)

지정된 인덱스에 해당하는 문서의 document 개체를 검색합니다.

### \[JavaScript\]

```javascript
doc = editor.Documents.Item( Index );
```

### \[VBScript\]

```vbscript
Set doc = editor.Documents.Item( Index )
```

## 매개 변수

`Index`

문서의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

```javascript
alert( "Full Name for the first document: " + editor.Documents.Item(1).FullName );
```

### \[VBScript\]

```vbscript
alert "Full Name for the first document: " & editor.Documents.Item(1).FullName
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
