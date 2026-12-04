# 선택 자르기 명령

## 요약

선택 영역을 잘라내어 클립보드로 이동합니다.

## 설명

선택 영역을 잘라내어 클립보드로 이동합니다. 이 명령 후에 다른 위치로 커서를 움직여 [**붙여넣기** 명령](edit_paste) 을 실행 하여 선택 사항을 붙여 넣을 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **자르기**
\> **선택 자르기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_EDIT_CUT_SEL (4444)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4444);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4444
```
