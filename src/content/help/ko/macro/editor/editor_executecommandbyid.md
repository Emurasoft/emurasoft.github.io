# ExecuteCommandByID 메서드 (Editor 개체)

명령 ID를 나타내는 정수로 식별되는 명령을 실행합니다.

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID( nID );
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID nID
```

## 매개 변수

`nID`

실행할 명령 ID를 나타내는 정수를 지정합니다. 사용할 수 있는 명령 목록은 [**명령 참조**](../../cmd/index)를 참조하십시오. 모든 명령을 사용할 수 있거나 지원되는 것은 아닙니다.

모든 명령의 ID는 [명령 ID 목록](../../plugin/cmdid/list)을 참조하십시오.

## 예시

### \[JavaScript\]

다음 예시는 창의 너비에서 줄을 나눕니다. 이 명령의 ID는 4379입니다.

```javascript
document.selection.SelectAll();
editor.ExecuteCommandByID( 4379 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
