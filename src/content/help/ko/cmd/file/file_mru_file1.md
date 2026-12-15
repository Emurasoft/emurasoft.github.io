# 최근 문서 목록 명령

## 요약

최근에 사용한 문서 중 지정한 문서를 엽니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성되며 최근에 사용한 파일 목록을 표시합니다. 이 명령은 지정한 파일을 엽니다. 최근 파일로 표시할 파일 수는 **도구** 메뉴(**도구** \> **사용자 지정** \> **기록**)에서 [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**기록** 페이지](../../dlg/customize/history/index)에 있는 **최근 파일 수** 텍스트 상자에서 설정할 수 있습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 파일이 새 탭이나 창에서 열리지 않고 현재 창에서 열려 현재 문서를 대체합니다. Shift 키를 누르고 있는 동안 메뉴에는 파일 이름 뒤에 "(현재 문서 대체)"가 표시됩니다. 현재 문서가 비어 있는 새 문서이면 어차피 파일이 그 문서를 대체하므로 메뉴에 이 표시가 나타나지 않습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **(파일 이름 선택)**
- [모든 명령](../tools/all_commands): **파일** \> **열기** \> **최근 파일** \> **(파일 이름 선택)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_FILE_MRU_FILE1 through EEID_FILE_MRU_FILE1 + 63 (from 4609 through 4609 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID (4609 + i);  // i is an integer from 0
through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4609 + i  ' i is an integer from 0 through
63
```
