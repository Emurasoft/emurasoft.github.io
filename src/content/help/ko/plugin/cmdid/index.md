# 명령 ID

EmEditor의 각 명령에는 명령 ID라는 번호가 있습니다. 헤더 파일 `plugin.h`에는 번호마다 상수가 정의되어 있습니다. 상수의 이름은 `EEID_`로 시작합니다.

## 플러그 인에서 명령 ID를 사용하려면

- [Editor\_ExecCommand](../macro/editor_execcommand)는 명령을 실행합니다.
- [Editor\_QueryStatus](../macro/editor_querystatus)는 명령을 사용할 수 있는지, 명령이 켜져 있는지를 반환합니다.

같은 기능의 메시지는 [EE\_EXEC\_COMMAND](../message/ee_exec_command)와 [EE\_QUERY\_STATUS](../message/ee_query_status)입니다. 예시는 [명령과 매크로 실행 (튜토리얼)](../tutorial/commands)을 참조하십시오.

## 매크로에서 명령 ID를 사용하려면

매크로에서는 번호를 사용합니다. `editor.ExecuteCommandByID( 4099 );`는 **저장** 명령을 실행합니다. [ExecuteCommandByID 메서드](../../macro/editor/editor_executecommandbyid)를 참조하십시오.

## 모든 명령

모든 명령을 범주별로 정리한 목록은 [명령 ID 목록](list)에 있습니다. [명령 참조](../../cmd/index)에 있는 각 명령의 페이지에도 ID가 있습니다.

```{toctree}
:maxdepth: 1
list
```
