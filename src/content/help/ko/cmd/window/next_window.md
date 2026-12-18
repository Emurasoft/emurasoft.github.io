# 다음 명령
## 요약

다음 문서로 전환합니다.

## 설명

다음으로 열려 있는 EmEditor 문서로 전환합니다. 이 명령의 동작은
[**다음 문서 명령에서 가장 최근에 사용한 문서로 전환** 체크 박스](../../dlg/customize/window/index)가 선택되어 있는지에 따라 달라집니다. 선택되어 있으면 이 명령은 마지막으로 사용한 문서로 전환합니다. 선택되어 있지 않으면 이 명령은
탭 표시줄에 표시된 다음 문서로 전환합니다.

## 실행하는 방법

- 기본 메뉴: **창** \> **다음 문서**
- [모든 명령](../tools/all_commands): **창** \> **문서 탐색** \> **다음 문서**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+TAB
- 기본 바로 가기 키 (Mac): ⌃⇥

## 플러그인 명령 ID

```
EEID_NEXT_WINDOW (4245)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4245);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4245
```
