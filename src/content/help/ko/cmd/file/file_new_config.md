# 새 구성 목록 명령

## 요약

지정한 구성으로 새 파일을 만듭니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성됩니다. 미리 정의된 구성 중에서 선택할 수 있습니다. 이 명령은 지정한 구성으로 새 파일을 만듭니다. 구성은 [**구성 정의** 대화 상자](../../dlg/configurations/index)에서 편집, 삭제 또는 추가할 수 있습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 새 문서가 새 탭이나 창에서 열리지 않고 현재 창에서 현재 문서를 대체합니다. Shift 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(현재 문서 대체)"가 표시됩니다. 현재 문서가 비어 있는 새 문서이면 어차피 새 문서가 그 문서를 대체하므로 메뉴에 이 표시가 나타나지 않습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **새로 만들기** \> **(구성 이름)**
- [모든 명령](../tools/all_commands): **파일** \> **새로 만들기** \> **(구성 이름)**
- 도구 모음: ![새 텍스트](../../images/filenew.webp) (화살표 부분) + (구성 이름)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_FILE_NEW_CONFIG through EEID_FILE_NEW_CONFIG + 255 (from 7168 through 7168 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(7168 + i);  // i is an integer from 0
through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 7168 + i  ' i is an integer from 0 through 255
```
