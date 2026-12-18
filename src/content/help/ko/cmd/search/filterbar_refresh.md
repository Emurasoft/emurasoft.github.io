# 새로고침 (필터 도구 모음) 명령

## 요약

현재 필터 설정으로 문서를 새로 고칩니다.

## 설명

현재 필터 설정으로 문서를 새로 고칩니다.

이 명령은 필터 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **필터 도구 모음** \> **새로 고침**
- 도구 모음: ![필터 새로고침](../../images/refresh.webp) (필터 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILTERBAR_REFRESH (3905)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3905);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3905
```
