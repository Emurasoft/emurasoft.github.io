# 시작점과 끝점을 전환 명령

## 요약

선택 시 시작 지점과 끝 지점을 전환합니다.

## 설명

커서를 선택 영역의 반대쪽 끝으로 이동합니다. 즉, 커서가 현재 선택 영역의 시작에 있으면 이 명령은 커서를 끝으로 이동하고, 끝에 있으면 시작으로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 모드** \> **시작점과 끝점을 전환**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: Shift + F8
- 기본 바로 가기 키 (Mac): ⇧F8

## 플러그인 명령 ID

```
EEID_SWITCH_START_END_SELECT (3850)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3850);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3850
```
