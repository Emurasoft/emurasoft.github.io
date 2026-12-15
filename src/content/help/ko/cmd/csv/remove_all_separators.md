# 모든 구분기호 제거 명령

## 요약

정상 모드에 있는 동안 모든 구분 기호를 제거합니다.

## 설명

일반 모드에서 모든 구분 기호를 제거합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **CSV** \> **구분기호** \> **모든 구분기호 제거**
- 도구 모음: ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ 모든 구분기호 제거
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_REMOVE_ALL_SEPARATORS (3886)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3886);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3886
```
