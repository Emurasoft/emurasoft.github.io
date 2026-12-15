# 왼쪽에 열 삽입 명령

## 요약

구분된 값 문서 내 현재 열의 왼 편에 새로운 열을 삽입합니다.

## 설명

구분된 값 문서에서 현재 열의 왼쪽에 새 열을 삽입합니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **열** \> **왼쪽에 열 삽입**
- [모든 명령](../tools/all_commands): **CSV** \> **열** \> **왼쪽에 열 삽입**
- 도구 모음: ![왼쪽에 열 삽입](../../images/insert_column.webp), 또는 ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ **왼쪽에 열 삽입**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_INSERT_COLUMN (3887)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3887);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3887
```
