# 모두 바꾸기 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음을 이용해서 모든 일치 문자열을 바꿉니다.

## 설명

찾기 도구 모음을 사용하여 일치하는 문자열을 모두 바꿉니다.

이 명령은 찾기 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **모두 바꾸기**
- 도구 모음: ![모두 바꾸기](../../images/find_replace_all.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_REPLACE_ALL (4582)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4582);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4582
```
