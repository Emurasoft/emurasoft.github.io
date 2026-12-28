# Documents 속성 (Editor 개체)

현재 열려 있는 문서의 [Documents 컬렉션](../documents/index)을 검색합니다.

### \[JavaScript\]

```javascript
docs = editor.Documents;
```

### \[VBScript\]

```vbscript
Set docs = editor.Documents
```

## 예시

### \[JavaScript\]

다음 예시는 그룹에 있는 모든 문서의 이름을 표시합니다.

```javascript
str = "";
docs = editor.Documents;
for( i = 1; i <= docs.Count; i++ ) {
	str += docs.Item( i ).Name + "\r\n";
}
alert( str );
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
