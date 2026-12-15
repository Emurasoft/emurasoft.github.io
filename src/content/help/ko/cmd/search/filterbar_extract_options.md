# 추출 옵션 (필터 도구 모음) 명령

## 요약

일치한 문자열 추출 명령의 옵션을 지정합니다.

## 설명

일치한 문자열 추출 명령의 옵션을 지정합니다. 이 명령은 [**필터 추출 옵션** 대화 상자](../../dlg/filter_extract_options/index)를 표시합니다. 이 대화 상자에서 [**일치하는 문자열 추출** 명령](filterbar_extract_matches)이 줄마다 처음 일치하는 문자열을 추출할지 일치하는 모든 문자열을 추출할지 선택하고, 구분 기호를 지정할 수 있습니다.

이 명령은 필터 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **필터 도구 모음** \> **추출 옵션**
- 도구 모음: ![추출 옵션](../../images/extract_all.webp) (필터 도구 모음) >  **추출 옵션**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILTERBAR_EXTRACT_OPTIONS (4086)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4086);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4086
```
