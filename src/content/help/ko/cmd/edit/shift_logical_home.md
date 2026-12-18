# 논리 홈까지 선택 명령

## 요약

선택 영역을 현재 논리 줄의 시작점으로 확장합니다.

## 설명

선택 영역을 현재 논리 줄의 시작점으로 확장합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **논리 홈까지 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+SHIFT+HOME
- 기본 바로 가기 키 (Mac): ⌥⇧↑

## 플러그인 명령 ID

```
EEID_SHIFT_LOGICAL_HOME (4181)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.StartOfLine(true,eeLineLogical);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine true,eeLineLogical
```
