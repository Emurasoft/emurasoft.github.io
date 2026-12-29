# Quit 메서드 (Window 개체)

매크로 실행을 종료합니다.

### \[JavaScript\]

```javascript
Quit();
```

### \[VBScript\]

```vbscript
Quit
```

## 예시

### \[JavaScript\]

다음 예시는 아무것도 선택되어 있지 않으면 매크로를 종료합니다.

```javascript
if( document.selection.IsEmpty ) {
	Quit();
}
alert( document.selection.Text );
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
