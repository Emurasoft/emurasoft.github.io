# 정규식 사용 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 정규식 사용 버튼을 설정/해제 합니다.

## 설명

찾기 도구 모음의 정규식 사용 버튼을 켜거나 끕니다. 이 명령이 활성화되어 있으면 [**정규식**](../../howto/search/search_regexp_syntax)을 사용하여 검색 문자열을 더 자세히 지정할 수 있습니다.

이 명령은 찾기 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **정규식 사용**
- 도구 모음: ![정규식 사용](../../images/find_reg_exp.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_REG_EXP (4574)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4574);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4574
```
