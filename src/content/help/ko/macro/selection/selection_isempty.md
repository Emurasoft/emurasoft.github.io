# IsEmpty 속성 (Selection 개체)

기준 지점이 활성 지점과 같은지 여부를 나타냅니다.

### \[JavaScript\]

```javascript
bEmpty = document.selection.IsEmpty;
```

### \[VBScript\]

```vbscript
bEmpty = document.selection.IsEmpty
```

## 예시

### \[JavaScript\]

다음 예시는 아무것도 선택되어 있지 않으면 커서 위치의 단어를 선택합니다.

```javascript
if( document.selection.IsEmpty ) {
	document.selection.SelectWord();
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
