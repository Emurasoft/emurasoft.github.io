# 탭 닫기 명령

## 요약

선택한 탭을 닫습니다.

## 설명

이 명령은 선택한 탭을 닫습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 [**모두 닫기** 명령](exit_all)과 같이 모든 문서가 닫힙니다. Shift 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **탭 닫기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CLOSE_TAB (23246)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23246);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23246
```
