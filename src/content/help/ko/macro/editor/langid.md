# LangID 속성 (Editor 개체)

현재 선택된 언어 ID를 검색합니다. 이 값은 [Microsoft에서 할당한 로캘 ID](https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-lcid/a9eac961-e77d-41a6-90a5-ce1a8b0cdb9c) 중 하나입니다.

### \[JavaScript\]

```javascript
nID = editor.LangID;
```

### \[VBScript\]

```vbscript
nID = editor.LangID
```

## 예시

### \[JavaScript\]

다음 예시는 EmEditor의 언어로 메시지를 표시합니다.

```javascript
if( editor.LangID == 1041 ) {
	alert( "完了" );
}
else {
	alert( "Done!" );
}
```

## 버전

EmEditor Professional 버전 15.5 이상에서 지원됩니다.
