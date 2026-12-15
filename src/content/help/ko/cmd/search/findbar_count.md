# 일치 항목 개수 세기 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 일치 항목 개수 세기 버튼을 설정/해제 합니다.

## 설명

찾기 도구 모음의 일치 항목 개수 세기 버튼을 켜거나 끕니다. 이 명령을 켜면 EmEditor가 지정한 문자열과 일치하는 항목의 수를 표시합니다.

이 명령은 찾기 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **일치 개수 세기**
- 도구 모음: ![일치 항목 개수 세기](../../images/find_count.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_COUNT (4578)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4578);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4578
```
