# 주석 표시 제거 명령

## 요약

선택 영역 또는 현재 줄에 주석 표시를 제거합니다.

## 설명

선택 영역에서 각 줄의 시작 부분에 있는 주석 기호를 제거합니다. 선택 영역이 없으면 이 명령은 현재 줄의 주석 기호를 제거합니다.

## 실행하는 방법

- 기본 메뉴: **변환** \> **주석 취소**
- [모든 명령](../tools/all_commands): **변환** \> **주석 취소**
- 도구 모음: ![주석 표시 제거 버튼](../../images/edituncomment.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EDIT_UNCOMMENT (4372)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4372);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4372
```
