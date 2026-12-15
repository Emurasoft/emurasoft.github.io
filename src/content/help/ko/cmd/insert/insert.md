# 삽입/덮어쓰기 명령

## 요약

삽입/덮어쓰기 모드를 설정/해제 합니다.

## 설명

삽입/덮어쓰기 모드를 전환합니다. EmEditor는 보통 삽입 모드로 시작합니다. 삽입 모드에서는 커서가 세로 막대 모양이며, 문자를 입력해도 기존 문자가 삭제되지 않습니다. 덮어쓰기 모드에서는 커서가 채워진 사각형 모양이 되며, 문자를 입력하면 커서 위치의 기존 문자를 덮어씁니다.

## 실행하는 방법

- 기본 메뉴: 없음
- [모든 명령](../tools/all_commands): **삽입** \> **삽입/덮어쓰기**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: Insert
- 기본 바로 가기 키 (Mac): Insert

## 플러그인 명령 ID

```
EEID_INSERT (4142)
```

## 매크로

### \[JavaScript\]

```javascript
document.selection.OverwriteMode = !document.selection.OverwriteMode;
```

### \[VBScript\]

```vbscript
document.selection.OverwriteMode = NOT document.selection.OverwriteMode
```
