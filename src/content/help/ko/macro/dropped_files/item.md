# Item 속성 (DroppedFiles 컬렉션)

지정된 인덱스에 해당하는 끌어서 놓은 파일의 파일 이름을 검색합니다.

### \[JavaScript\]

```javascript
str = DroppedFiles.Item( Index );
```

### \[VBScript\]

```vbscript
str = DroppedFiles.Item( Index )
```

## 매개 변수

`Index`

끌어서 놓은 파일의 인덱스를 1부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 놓은 파일 중에서 확장자가 .txt인 파일을 엽니다. **파일 놓음** 이벤트 시 실행하십시오.

```javascript
for( i = 1; i <= DroppedFiles.Count; i++ ) {
	strFile = DroppedFiles.Item( i );
	if( /\.txt$/i.test( strFile ) ) {
		editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
	}
}
```

## 버전

EmEditor Professional 버전 8.00 이상에서 지원됩니다.
