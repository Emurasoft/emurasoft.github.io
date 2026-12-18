# 한 줄 아래까지 선택 명령

## 요약

선택 영역을 한 줄 아래로 확장합니다.

## 설명

선택 영역을 한 줄 아래로 확장합니다. 선택한 텍스트가 없으면 이 명령은 커서 위치부터 한 줄 아래의 같은 위치까지 선택합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **선택 확장** \> **한 줄 아래까지 선택**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: SHIFT+DOWN ARROW
- 기본 바로 가기 키 (Mac): ⇧↓

## 플러그인 명령 ID

```
EEID_SHIFT_DOWN (4177)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.LineDown(true,1);
```

### \[VBScript\]

```vbscript
document.selection.LineDown true,1
```
