# KeepRunning 속성 (Shell 개체)

V8을 사용하는 동안 매크로를 계속 실행할지를 나타내는 플래그를 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
b = shell.KeepRunning;
shell.KeepRunning = b;
```

### \[VBScript\]

```vbscript
b = shell.KeepRunning
shell.KeepRunning = b
```

## 참고

V8 매크로는 보통 `fetch`나 `setTimeout`과 같은 비동기 함수가 끝나지 않았어도 마지막 줄을 실행하면 종료됩니다. 이러한 함수를 호출하기 전에 이 속성을 true로 설정하고, 작업이 끝나면 false로 설정하십시오. 속성이 계속 true이면 **매크로** 메뉴에서 [**중지**](../../cmd/macros/macro_stop)를 선택할 때까지 매크로가 종료되지 않습니다.

이 속성은 JScript 및 VBScript 매크로에는 효과가 없습니다.

## 예시

### \[JavaScript\]

다음 예시는 1초 동안 기다린 다음 텍스트를 삽입합니다.

```javascript
#language = "V8"
shell.KeepRunning = true;
setTimeout( function() {
	document.write( "Hello!" );
	shell.KeepRunning = false;
}, 1000 );
```

## 버전

EmEditor Professional 버전 23.1 이상에서 지원됩니다.
