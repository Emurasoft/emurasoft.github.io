# 선택 내에서만 (찾기 도구 모음) 명령
## 요약

찾기 도구 모음에서 선택 내에서만 버튼을 설정/해제 합니다.

## 설명

찾기 도구 모음의 선택 내에서만 버튼을 켜거나 끕니다. 이 명령을 켜면 **찾기** 기능이 선택한 영역 안에서만 검색합니다.

이 명령은 찾기 도구 모음이 표시되어 있을 때만 작동합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **검색** \> **찾기 도구 모음** \> **선택 내에서만**
- 도구 모음: ![선택 내에서만](../../images/find_sel_only.webp) (찾기 도구 모음)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FINDBAR_SEL_ONLY (4580)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4580);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4580
```
