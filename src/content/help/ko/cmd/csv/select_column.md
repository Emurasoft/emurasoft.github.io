# 제목 없이 CSV 열 선택 명령

## 요약

CSV 문서의 수직 선택 모드로 제목 없이 현재 열을 선택합니다.

## 설명

CSV 문서에서 제목을 제외한 현재 열을 세로 선택 모드로 선택합니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **열** \> **제목 없이 열 선택**
- [모든 명령](../tools/all_commands): **CSV** \> **열** \> **제목 없이 열 선택**
- 도구 모음: ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ 제목 없이 열 선택
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SELECT_COLUMN (4461)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4461);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4461
```
