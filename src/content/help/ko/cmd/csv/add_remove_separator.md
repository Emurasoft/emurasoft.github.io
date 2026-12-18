# 구분 기호 추가/제거 명령

## 요약

일반 모드에서 고정 너비 열로 변환하기 위해 커서 위치(또는 눈금자에서 가리키는 위치)에 구분 기호를 추가하거나 제거합니다.

## 설명

일반 모드에서 고정 너비 열로 변환할 준비를 하기 위해 커서 위치(또는 눈금자에서 가리킨 위치)에 구분 기호를 추가하거나 제거합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **CSV** \> **구분 기호** \> **구분 기호 추가/제거**
- 도구 모음: ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ 구분기호 추가/제거
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_ADD_REMOVE_SEPARATOR (3884)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3884);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3884
```
