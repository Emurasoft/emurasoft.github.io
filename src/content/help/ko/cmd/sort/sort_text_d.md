# Z 부터 A 까지 정렬 명령

## 요약

텍스트를 현재 열에서 내림차순으로 정렬합니다.

## 설명

현재 열의 텍스트를 내림차순으로 정렬합니다. 텍스트에 알파벳 문자(A-Z 및 a-z)가 없으면 이 명령은 숫자 값으로 정렬을 시도합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: **정렬** \> **Z 부터 A까지 정렬**
- [모든 명령](../tools/all_commands): **정렬** \> **Z 부터 A까지 정렬**
- 도구 모음: ![Z 부터 A 까지 정렬](../../images/sortingz-a.webp)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SORT_TEXT_D (4478)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4478);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4478
```
