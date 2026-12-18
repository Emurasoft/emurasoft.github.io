# 구분 기호 자동 추가 명령

## 요약

일반 모드에서 고정 너비 열로 변환하기 위해 구분 기호를 자동으로 감지하여 추가합니다.

## 설명

일반 모드에서 고정 너비 열로 변환할 준비를 하기 위해 구분 기호를 자동으로 감지하여 추가합니다.

메뉴에서 이 명령을 선택할 때 Shift 키를 누르고 있으면 그룹 내 모든 문서에서 명령이 실행됩니다. Shift 키를 누르고 있는 동안 메뉴의 명령 이름 뒤에 "(그룹 내 모든 문서)"가 표시됩니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **CSV** \> **구분 기호** \> **구분 기호 자동 추가**
- 도구 모음: ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ 구분기호 자동 추가
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_AUTO_ADD_SEPARATORS (3885)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3885);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3885
```
