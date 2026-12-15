# 이전으로 점프 명령

## 요약

출력 모음 또는 구문 검사기의 이전 위치로 이동합니다.

## 설명

출력 모음의 이전 위치로 이동합니다. 출력 모음이 표시되어 있지 않으면 구문 검사기의 이전 위치로 이동하고, 구문 검사기도 표시되어 있지 않으면 책갈피 모음의 이전 위치로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **고급** \> **이전으로 점프**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+F4
- 기본 바로 가기 키 (Mac): ⇧⌘', ⇧F4

## 플러그인 명령 ID

```
EEID_JUMP_PREV (4443)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4443);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4443
```
