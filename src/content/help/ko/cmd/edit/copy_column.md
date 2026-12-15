# 열 복사 명령

## 요약

선택한 열 또는 현재 열을 클립보드에 복사합니다.

## 설명

선택한 열 또는 현재 열을 클립보드에 복사합니다. 이 명령은 CSV 모드 또는 이진 (16진수 보기)에서만 사용할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **복사** \> **열 복사**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_COPY_COLUMN (3964)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3964);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3964
```
