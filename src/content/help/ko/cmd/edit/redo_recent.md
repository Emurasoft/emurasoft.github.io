# 최근의 다시 실행 (여러 항목) 명령

## 요약

지정한 작업까지 다시 실행합니다.

## 설명

지정한 작업까지 다시 실행합니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **편집** \> **다시 실행** \> **최근의 다시 실행 (여러 항목)**
- 도구 모음: ![다시 실행 화살표](../../images/editredo.webp) (화살표 부분)
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_REDO_RECENT through EEID_REDO_RECENT + 63 (from 22912 through 22912 + 63)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22912 + i); //i is an integer from 0 through 63
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22912 + i 'i is an integer from 0 through 63
```
