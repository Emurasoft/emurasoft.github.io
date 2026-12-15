# 모두 닫기 명령

## 요약

모든 열린 파일을 닫습니다.

## 설명

이 명령은 열려 있는 모든 파일을 닫습니다. 수정된 파일이 있으면 변경 내용을 저장할지 선택하는 메시지가 나타납니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **모두 끝내기**
- [모든 명령](../tools/all_commands): **파일** \> **닫기** \> **모두 닫기**
- 도구 모음: ![모두 닫기](../../images/exitall.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: ALT+SHIFT+X
- 기본 바로 가기 키 (Mac): ⌥⌘W

## 플러그인 명령 ID

```
EEID_EXIT_ALL (4119)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4119);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4119
```
