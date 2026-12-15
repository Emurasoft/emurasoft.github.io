# 저장 후 닫기 명령

## 요약

현재 파일을 저장한 후 닫습니다.

## 설명

현재 문서의 변경 내용을 저장하고 문서를 닫습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 [**모두 저장 후 닫기** 명령](save_exit_all)과 같이 모든 창의 문서가 저장되고 닫힙니다. Shift 키를 누르고 있는 동안 메뉴에는 명령 이름 뒤에 "(모든 창)"이 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **저장 후 닫기**
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **저장 후 닫기**
- 도구 모음: ![저장 후 닫기](../../images/filesaveexit.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+E
- 기본 바로 가기 키 (Mac): ⌃⌘W

## 플러그인 명령 ID

```
EEID_FILE_SAVE_EXIT (4116)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4116);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4116
```
