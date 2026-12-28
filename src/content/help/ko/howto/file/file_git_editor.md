# EmEditor를 Git 편집기로 사용하려면 {{win}}

메시지 없이 `git commit`을 실행하면 Git이 편집기를 엽니다. 이 편집기를 EmEditor로 설정할 수 있습니다.

1. 명령 프롬프트 또는 PowerShell을 열고 다음 명령을 실행합니다.

```shell
git config --global core.editor "emeditor -sp"
```

2. 테스트하려면 커밋할 변경 내용이 있는 리포지토리에서 `git commit`을 실행합니다.
3. EmEditor에서 메시지를 입력하고 파일을 저장한 다음 EmEditor를 닫습니다. 그러면 Git이 커밋을 만듭니다.

`-sp`는 EmEditor를 별도의 프로세스로 시작하므로 Git이 창을 닫을 때까지 기다립니다. 이 옵션은 첫 번째 옵션이어야 합니다.

## EmEditor가 시작되지 않으면

EmEditor가 `PATH`에 없는 것입니다. 대신 다음 예와 같이 전체 경로를 사용합니다.

```shell
git config --global core.editor "'C:/Program Files/EmEditor/EmEditor.exe' -sp"
```

## 참조

- [Claude Code의 편집기로 EmEditor 사용하기](file_claude_editor)
- [커밋 목록 플러그 인을 사용하려면](../plugin/plugin_commit_list)
- [명령 줄 옵션 사용](file_commandline)
