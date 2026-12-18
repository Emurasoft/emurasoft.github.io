# 반전 탭/줄 내어쓰기 명령

## 요약

커서를 왼쪽 탭 위치로 이동하거나 줄 들여쓰기를 줄입니다.

## 설명

커서를 이전 탭 위치로 이동합니다. 텍스트가 선택되어 있으면 이 명령은 [**줄 내어쓰기** 명령](../convert/unindent)과 같이 선택한 줄의 들여쓰기를 줄입니다. CSV 문서의 셀 선택 모드에서는 이 명령이 커서를 이전 셀로 이동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **가로로 커서 이동** \> **반전 탭/줄 내어쓰기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음
- 기본 바로 가기 키 (Mac): ⇧⇥

## 플러그인 명령 ID

```
EEID_SHIFT_TAB (4189)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4189);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4189
```
