# 최근 폴더 목록 명령

## 요약

최근에 사용한 폴더 중 지정한 폴더를 엽니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성됩니다. 이 명령을 사용하면 최근에 사용한 파일이 들어 있는 폴더를 선택하여 열 수 있습니다. 최근 사용한 폴더로 표시할 폴더 수는 **도구** 메뉴(**도구** \> **사용자 지정** \> **기록**)에서 [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**기록** 페이지](../../dlg/customize/history/index)에 있는 **최근 파일 수** 텍스트 상자에서 설정할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **시스템 트레이 아이콘 메뉴** \> **최근 폴더** \> **(폴더 경로 선택)**
- [모든 명령](../tools/all_commands): **파일** \> **열기** \> **최근 폴더** \> **(폴더 경로 선택)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_FILE_MRU_FOLDER1 through EEID_FILE_MRU_FOLDER1 + 63 (from 4992 through 4992 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4992 + i);  // i is an integer from 0 through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4992 + i   ' i is an integer from 0 through 63
```
