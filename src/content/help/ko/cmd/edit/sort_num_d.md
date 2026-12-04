# 내림차순 정렬 명령

## 요약

내림차순으로 현재 열의 숫자를 정렬합니다.

## 설명

내림차순으로 현재 열의 숫자를 정렬합니다.
이 명령은 숫자가 아닌 문자에 대해서는 작동하지 않습니다.

## 실행하는 방법

- 기본 메뉴: **편집** \> **구분된 값/정렬** \> **내림차순 정렬**
- [모든 명령](../tools/all_commands): **편집** \> **구분된 값/정렬** \> **내림차순 정렬**
- 도구 모음: ![내림차순 정렬](../../images/sorting9-0.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SORT_NUM_D (4480)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4480);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4480
```
