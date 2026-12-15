# 무작위 정렬 명령

## 요약

현재 열을 무작위로 정렬합니다.

## 설명

현재 열에서 무작위로 정렬합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **정렬** \> **무작위 정렬**
- [모든 명령](../tools/all_commands): **정렬** \> **무작위 정렬**
- 도구 모음: ![무작위 정렬](../../images/sort_random.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SORT_RANDOM (4003)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4003);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4003
```
