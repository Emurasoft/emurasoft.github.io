# 임시로 따옴표 숨기기 명령

## 요약

현재 CSV 문서를 따옴표나 이스케이프 문자 없이 일시적으로 표시합니다.

## 설명

현재 CSV 문서를 따옴표나 이스케이프 문자 없이 일시적으로 표시할지 여부를 전환합니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **임시로 따옴표 숨기기**
- [모든 명령](../tools/all_commands): **CSV** \> **임시로 따옴표 숨기기**
- 도구 모음: ![임시로 따옴표 숨기기](../../images/csv_hide_quotes.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_CSV_HIDE_QUOTES (4067)
```

## 매크로

### \[JavaScript\]

```javascript
document.HideQuotes = !document.HideQuotes;
```

### \[VBScript\]

```vbscript
document.HideQuotes = Not document.HideQuotes
```
