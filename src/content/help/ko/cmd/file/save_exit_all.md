# 저장 후 모두 닫기 명령

## 요약

모든 열린 파일을 저장한 후 닫습니다.

## 설명

열려 있는 모든 파일을 저장하고 닫습니다. 이 명령은 [**모두 저장** 명령](file_save_all)을 실행한 후 [**모두 닫기** 명령](exit_all)을 실행하는 것과 같습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **저장 후 모두 닫기**
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **저장 후 모두 닫기**
- 도구 모음: ![모두 저장 후 닫기](../../images/saveexitall.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: CTRL+SHIFT+E
- 기본 바로 가기 키 (Mac): ⌃⌥⌘W

## 플러그인 명령 ID

```
EEID_SAVE_EXIT_ALL (4118)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4118);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4118
```
