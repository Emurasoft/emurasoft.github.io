# 탭 또는 줄 들여쓰기 명령

## 요약

탭 문자를 삽입하거나, 또는 줄 들여쓰기를 합니다.

## 설명

커서 위치에 탭 문자를 삽입합니다. 여러 줄이 선택되어 있으면 이 명령은 [**줄 들여쓰기** 명령](../convert/indent)과 같이 선택한 줄의 들여쓰기를 늘립니다. CSV 문서의 셀 선택 모드에서는 이 명령이 커서를 다음 셀로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **탭 삽입/줄 들여쓰기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: TAB
- 기본 바로 가기 키 (Mac): ⇥

## 플러그인 명령 ID

```
EEID_TAB (4188)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4188);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4188
```
