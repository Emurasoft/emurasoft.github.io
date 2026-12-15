# 열 분리 명령

## 요약

CSV 문서에서 선택한 열을 분할합니다.

## 설명

이 명령은 [**열 분리** 대화 상자](../../dlg/split_column/index)를 표시하고, CSV 문서의 선택한 열을 분리합니다.

## 실행하는 방법

- 기본 메뉴: **CSV** \> **열** \> **열 분리**
- [모든 명령](../tools/all_commands): **CSV** \> **열** \> **열 분리**
- 도구 모음: ![열/구분기호 도구 모음 버튼](../../images/columns_separators.webp) \+ **열 분리**
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_SPLIT_COLUMN (4057)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4057);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4057
```
