# 열 이동/복사 명령

## 요약

선택한 열 또는 CSV 문서의 현재 열을 지정된 위치로 이동하거나 복사합니다.

## 설명

이 명령은 [**열 이동/복사** 대화 상자](../../dlg/move_column/index)를 표시하고, CSV 문서의 선택한 열 또는 현재 열을 지정한 위치로 이동하거나 복사합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **CSV** \> **열** \> **열 이동/복사**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_MOVE_COLUMN (4046)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4046);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4046
```
