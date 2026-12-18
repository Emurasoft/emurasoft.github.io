# 다음 노드까지 선택 명령

## 요약

윤곽이 보여지는 동안 선택 영역을 다음 노드로 확장합니다.

## 설명

윤곽이 표시되어 있을 때 선택 영역을 다음 노드까지 확장합니다. 윤곽 가이드가 표시되어 있어야 합니다([**윤곽 가이드** 명령](../view/outline_guide) 참조).

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **윤곽** \> **다음 노드까지 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: Alt+Shift+Down
- 기본 바로 가기 키 (Mac): ⌃⌥⇧↓

## 플러그인 명령 ID

```
EEID_SHIFT_NEXT_NODE (4417)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4417);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4417
```
