# Editor\_ExecCommand

지정한 명령을 실행합니다. 이 인라인 함수를 사용하거나 [EE\_EXEC\_COMMAND](../message/ee_exec_command) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_ExecCommand( HWND hwnd, UINT nCmdID );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmdID`

실행할 명령의 식별자입니다. [명령 ID](../cmdid/index)를 참조하십시오.

## 반환 값

반환 값은 사용되지 않습니다.
