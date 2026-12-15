# 줄 복사 명령

## 요약

선택된 줄 또는 현재 줄을 클립보드에 복사합니다.

## 설명

선택한 줄 또는 커서 위치의 논리 줄 하나를 클립보드에 복사합니다. 다중 선택이 있으면 이 명령은 아무 작업도 하지 않습니다. 이 명령을 실행한 후 커서를 다른 위치로 옮기고 [**붙여넣기** 명령](edit_paste)을 실행하여 줄을 넣을 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **복사** \> **줄 복사**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EDIT_COPY_LINE (4192)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4192);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4192
```
