# IsActiveEndGreater 속성 (Selection 개체)

활성 지점이 아래쪽 지점과 같은지 여부를 나타냅니다.

### \[JavaScript\]

```javascript
bGreater = document.selection.IsActiveEndGreater;
```

### \[VBScript\]

```vbscript
bGreater = document.selection.IsActiveEndGreater
```

## 예시

### \[JavaScript\]

다음 예시는 커서가 선택 영역의 시작에 있는지 끝에 있는지 표시합니다.

```javascript
if( document.selection.IsActiveEndGreater ) {
	alert( "End" );
}
else {
	alert( "Start" );
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
