# 모든 셀을 따옴표로 묶기 명령

## 요약

CSV 문서의 모든 셀을 큰따옴표로 묶습니다.

## 설명

CSV 문서의 모든 셀을 큰따옴표로 묶습니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **고급** \> **모든 셀을 따옴표로 묶기**
- [모든 명령](../tools/all_commands): **CSV** \> **고급** \> **모든 셀을 따옴표로 묶기**
- 도구 모음: ![CSV 변환기 도구 모음 버튼](../../images/convert_to.webp) \+ **모든 셀을 따옴표로 묶기**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ADD_QUOTES (3966)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3966);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3966
```
