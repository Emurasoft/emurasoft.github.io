# 탭 창 위치 복원 명령

## 요약

탭 창을 이전에 저장한 위치로 복원합니다.

## 설명

이 명령은 탭 창을 이전에 저장한 위치로 복원합니다. 탭 창 위치는 탭 창을 이동하거나 크기를 조정한 후 닫을 때, 또는 [**사용자 지정** 대화 상자](../../dlg/customize/index)의 [**창** 페이지](../../dlg/customize/window/index)에서 **창 탭 위치 복원** 체크 박스가 선택된 상태에서 탭을 사용하지 않도록 설정할 때 자동으로 저장됩니다. 위치가 저장될 때까지 이 명령은 사용할 수 없습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **창** \> **복원** \> **탭 창 위치 복원**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_RESTORE_COMBINED_POS (4543)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4543);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4543
```
