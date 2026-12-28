# 명령 줄에서 매크로 실행 (튜토리얼) {{win}}

배치 파일이나 작업 스케줄러에서 EmEditor를 시작하고 매크로를 실행할 수 있습니다.

```
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

- `/sp`는 이미 열려 있는 창과 별도로 EmEditor를 시작합니다.
- `/mf`는 매크로를 지정합니다. 매크로는 파일이 열린 후에 실행됩니다.

다음 매크로는 파일을 변경하고 저장한 다음 EmEditor를 종료합니다.

```javascript
document.selection.Replace( "apple", "orange", eeReplaceAll );
document.Save( document.FullName );
editor.ExecuteCommandByID( 4119 );   // 모두 닫기
```

마지막 줄은 [**모두 닫기** 명령](../../cmd/file/exit_all)을 실행합니다. 이 줄이 없으면 EmEditor의 창이 열린 상태로 남습니다.

## 매크로에 값을 전달하려면

배치 파일에서 환경 변수를 설정합니다.

```
set NEW_NAME=orange
EmEditor.exe /sp "C:\Test\list.txt" /mf "C:\Macros\convert.jsee"
```

매크로는 [`GetEnv` 메서드](../shell/get_env)로 이 값을 읽습니다.

```javascript
strNew = shell.GetEnv( "NEW_NAME" );
document.selection.Replace( "apple", strNew, eeReplaceAll );
```

## 참고

- 이러한 매크로에서는 `alert`, `prompt`, `confirm`을 사용하지 마십시오. 매크로가 클릭을 기다리며 멈추기 때문입니다.
- 배치 파일에 문제를 알리려면 [`Stderr` 메서드](../editor/stderr)를 사용합니다.

모든 옵션은 [명령 줄 옵션 사용](../../howto/file/file_commandline)을 참조하십시오.
