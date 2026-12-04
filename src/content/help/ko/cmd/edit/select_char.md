# 문자 선택 명령

## 요약

문자 선택 모드로 전환합니다.

## 설명

문자 선택 모드로 전환합니다.
이 명령은 키보드로 여러 문자를 강조 표시 할수 있습니다.
화살표 키로 커서를 움직이면 선택이 확장되거나 축소됩니다.
[**복사** 명령](edit_copy) 또는 [**자르기** 명령](edit_cut) 을 선택하면
문자 선택 모드가 종료됩니다. 이 명령은 SHIFT키를 누른 채 화살표 키 하나를 누른것과 동일하게 작용됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **문자 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: F8

## 플러그인 명령 ID

```
EEID_SELECT_CHAR (4153)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4153);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4153
```
