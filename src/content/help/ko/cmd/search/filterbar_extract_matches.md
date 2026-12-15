# 일치하는 문자열 추출 (필터 도구 모음) 명령

## 요약

새로운 문서로 일치하는 문자열을 추출합니다.

## 설명

일치하는 문자열을 새 문서로 추출합니다. 기본적으로 각 줄에서 처음 일치하는 문자열만 추출됩니다. 일치하는 모든 문자열을 추출하려면 [**추출 옵션** 명령](filterbar_extract_options)이 표시하는 [**필터 추출 옵션** 대화 상자](../../dlg/filter_extract_options/index)에서 **일치하는 모든 문자열 추출**을 선택합니다.

이 명령은 빠른 보기 모드에서도 사용할 수 있습니다. 필터가 아직 실행 중이면 EmEditor는 필터가 끝날 때까지 기다립니다.

이 명령은 필터 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **필터 도구 모음** \> **일치하는 문자열 추출**
- 도구 모음: ![일치하는 문자열 추출](../../images/extract_all.webp) (필터 도구 모음) >  **일치하는 문자열 추출**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILTERBAR_EXTRACT_MATCHES (4084)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4084);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4084
```
