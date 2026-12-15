# 최근 작업 영역 명령

## 요약

최근에 사용한 작업 영역 중 지정한 작업 영역을 엽니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성되며 최근에 연 작업 영역 파일 목록을 표시합니다. 이 명령은 지정한 작업 영역 파일을 열어, EmEditor에서 현재 열려 있는 모든 문서의 전체 경로 이름, 커서 위치 및 기타 설정을 [**작업 영역 저장** 명령](workspace_save_current) 또는 [**다른 이름으로 작업 영역 저장** 명령](workspace_save_as)으로 이전에 저장한 파일의 상태로 복원합니다. 최근 파일로 표시할 파일 수는 **도구** 메뉴(**도구** \> **사용자 지정** \> **기록**)에서 [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**기록** 페이지](../../dlg/customize/history/index)에 있는 **최근 파일 수** 텍스트 상자에서 설정할 수 있습니다.

메뉴에서 이 명령을 선택할 때 Ctrl 키를 누르고 있으면 이미 열려 있는 문서는 그대로 열려 있고 작업 영역의 문서가 추가됩니다. Ctrl 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(열린 문서 유지)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **작업 영역** \> **(최근 작업 영역)**
- [모든 명령](../tools/all_commands): **파일** \> **작업 영역** \> **최근 작업 영역** \> **(최근 작업 영역)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_WORKSPACE_RECENT_FILE1 through EEID_WORKSPACE_RECENT_FILE1 + 63 (from 22784 through 22784 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID (22784 + i);  // i is an integer from 0
through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22784 + i  ' i is an integer from 0 through
63
```
