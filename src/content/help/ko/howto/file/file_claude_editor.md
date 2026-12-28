# Claude Code의 편집기로 EmEditor 사용하기

Claude Code의 [대화형 모드](https://code.claude.com/docs/en/interactive-mode)에서 Ctrl+G를 누르면 프롬프트 텍스트를 편집할 수 있도록 메모장이 열립니다. 다음 단계에 따라 Ctrl+G로 열리는 편집기를 EmEditor로 변경할 수 있습니다.

1. Claude Code를 종료합니다.
2. EmEditor가 `PATH`에 포함되어 있는지 확인합니다. 데스크톱 설치 프로그램을 사용했다면 이미 설정되어 있을 것입니다. 휴대용 버전을 사용하는 경우 다음과 같이 `PATH`를 설정합니다.
   1. Windows 시작 메뉴를 열고 **환경 변수**를 검색한 다음 **계정의 환경 변수 편집**을 선택합니다.
   2. **시스템 속성**에서 **환경 변수** 버튼을 클릭합니다.
   3. **사용자 변수** 섹션에서 **Path** 항목을 선택하고 **편집**을 클릭합니다.
   4. **새로 만들기**를 클릭하고 EmEditor 설치 폴더의 경로를 붙여 넣습니다.
   5. 열려 있는 각 창에서 **확인**을 클릭하여 저장합니다.
   6. 새 `PATH`가 적용되도록 터미널을 닫았다가 다시 엽니다.
3. EmEditor에서 `%USERPROFILE%\.claude\settings.json` 파일을 엽니다.
4. `env` 섹션에 `VISUAL` 변수를 추가합니다.

```json
{
  "env": {
    "VISUAL": "emeditor -sp"
  }
}
```

   - `"env"` 섹션이 이미 있으면 그 안에 `"VISUAL": "emeditor -sp"` 줄을 추가하고, 바로 앞 줄이 쉼표로 끝나는지 확인합니다.
   - `"env"` 섹션이 없으면 위에 표시된 블록 전체를 추가합니다. 파일에 이미 다른 설정이 있으면 쉼표로 구분하여 그 옆에 `"env"`를 추가합니다.
   - 파일을 저장합니다.
5. Claude Code를 실행합니다. Ctrl+G를 누르면 EmEditor가 열립니다. 열린 문서에 텍스트를 입력하고 EmEditor를 닫습니다. 입력한 텍스트가 Claude Code 입력 상자에 나타납니다.

## 문제 해결

- **Claude Code에서 Ctrl+G를 눌러도 EmEditor가 열리지 않는 경우.** 터미널을 열고 `emeditor`를 실행합니다. EmEditor가 시작되면 `PATH`가 올바르게 설정된 것입니다. EmEditor가 시작되지 않으면 2단계를 참조하십시오.
- **`PATH`가 올바른데도 Ctrl+G로 EmEditor가 열리지 않는 경우** `VISUAL` 값을 `emeditor.exe`의 전체 경로로 변경합니다. JSON에서는 백슬래시를 두 번 써서 이스케이프해야 합니다. 예:

```json
{
  "env": {
    "VISUAL": "C:\\path_to\\EmEditor\\EmEditor.exe -sp"
  }
}
```

## 참조

- [EmEditor를 Git 편집기로 사용하려면](file_git_editor)
- [EmEditor MCP 서버](../mcp/index)
