# 전체 단어 일치 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 '전체 단어 일치' 버튼을 설정/해제 합니다.

## 설명

찾기 도구 모음의 전체 단어 일치 버튼을 켜거나 끕니다. 이 명령을 켜면 일치한 위치의 단어 전체가 검색어와 일치할 때만 결과를 반환합니다. (예: "searches"는 "search"와 일치하는 것으로 반환되지 않습니다.)

이 명령은 찾기 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **전체 단어 일치**
- 도구 모음: ![전체 단어 일치](../../images/find_only_word.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_ONLY_WORD (4576)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4576);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4576
```
